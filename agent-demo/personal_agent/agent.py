"""Agent 核心：理解输入 -> 调用工具 -> 观察结果 -> 继续生成。"""

from .llm import BaseLLM
from .memory import ConversationMemory
from .tools import ToolRegistry

DEFAULT_SYSTEM_PROMPT = (
    "你是一个简洁、可靠的个人助手。"
    "需要计算或查询时间时优先使用工具；工具失败后说明原因，不要编造结果。"
)


class Agent:
    def __init__(
        self,
        llm: BaseLLM,
        tools: ToolRegistry,
        memory: ConversationMemory | None = None,
        max_steps: int = 6,
    ) -> None:
        if max_steps < 1:
            raise ValueError("max_steps 必须大于等于 1")
        self.llm = llm
        self.tools = tools
        self.memory = memory or ConversationMemory(DEFAULT_SYSTEM_PROMPT)
        self.max_steps = max_steps

    def run(self, user_input: str) -> str:
        """运行一轮对话，允许模型连续调用多次工具。"""
        if not user_input.strip():
            raise ValueError("输入不能为空")

        self.memory.add_user(user_input.strip())

        for _ in range(self.max_steps):
            response = self.llm.generate(self.memory.messages, self.tools.schemas())

            if response.tool_calls:
                # 先保存模型的工具调用，再逐条追加工具执行结果。
                self.memory.add_assistant(response.content, response.tool_calls)
                for call in response.tool_calls:
                    result = self.tools.execute(call)
                    self.memory.add_tool(call.id, call.name, result)
                continue

            if response.content.strip():
                self.memory.add_assistant(response.content)
                return response.content

            raise RuntimeError("模型既没有返回文本，也没有请求工具调用")

        raise RuntimeError(f"已达到最大执行步数 {self.max_steps}，请缩小任务或调大步数")
