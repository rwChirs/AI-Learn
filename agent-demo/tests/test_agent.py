import unittest
from typing import Any

from personal_agent import Agent, LLMResponse, ToolCall
from personal_agent.llm import BaseLLM, RuleBasedLLM
from personal_agent.tools import CalculatorTool, ToolRegistry


class FakeLLM(BaseLLM):
    """按顺序返回预设响应，用来测试 Agent 而不访问网络。"""

    def __init__(self, responses: list[LLMResponse]) -> None:
        self.responses = iter(responses)
        self.received_messages: list[list[dict[str, Any]]] = []

    def generate(
        self, messages: list[dict[str, Any]], tools: list[dict[str, Any]]
    ) -> LLMResponse:
        self.received_messages.append(messages)
        return next(self.responses)


class AgentTests(unittest.TestCase):
    def test_agent_executes_tool_then_returns_answer(self) -> None:
        llm = FakeLLM(
            [
                LLMResponse(
                    tool_calls=[
                        ToolCall("call-1", "calculator", {"expression": "2 + 3"})
                    ]
                ),
                LLMResponse(content="2 + 3 = 5"),
            ]
        )
        agent = Agent(llm, ToolRegistry([CalculatorTool()]))

        self.assertEqual(agent.run("帮我算 2 + 3"), "2 + 3 = 5")
        roles = [message["role"] for message in agent.memory.messages]
        self.assertEqual(roles, ["system", "user", "assistant", "tool", "assistant"])
        self.assertEqual(agent.memory.messages[-2]["content"], "5")
        self.assertEqual(llm.received_messages[1][-1]["role"], "tool")

    def test_agent_stops_at_max_steps(self) -> None:
        llm = FakeLLM(
            [LLMResponse(tool_calls=[ToolCall("call-1", "unknown", {})])]
        )
        agent = Agent(llm, ToolRegistry(), max_steps=1)

        with self.assertRaisesRegex(RuntimeError, "最大执行步数"):
            agent.run("测试")

    def test_offline_agent_end_to_end(self) -> None:
        agent = Agent(RuleBasedLLM(), ToolRegistry([CalculatorTool()]))

        answer = agent.run("计算 12 * (3 + 2)")

        self.assertIn("60", answer)

    def test_clear_memory_keeps_system_prompt(self) -> None:
        agent = Agent(RuleBasedLLM(), ToolRegistry([CalculatorTool()]))
        agent.run("1 + 1")
        agent.memory.clear()

        self.assertEqual(len(agent.memory.messages), 1)
        self.assertEqual(agent.memory.messages[0]["role"], "system")


if __name__ == "__main__":
    unittest.main()
