"""
极简个人 Agent：对话记忆 + 工具调用 + Agent Loop，不使用 Agent 框架。

安装：
    python3 -m pip install openai

配置（OpenAI 或任何兼容 OpenAI Chat Completions 的服务）：
    export OPENAI_API_KEY="你的 API Key"
    export OPENAI_MODEL="gpt-4o-mini"                  # 可换成你的模型
    export OPENAI_BASE_URL="https://api.openai.com/v1" # 第三方服务时修改

运行：
    python3 personal-agent_minimal-demo_2026-12-04.py

试试提问：
    现在几点？
    帮我计算 (18 + 24) * 3
    我叫小明，记住；下一轮再问：我叫什么？
"""

import ast
import json
import operator
import os
from datetime import datetime

from openai import OpenAI

MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
SYSTEM_PROMPT = "你是一个简洁的个人助理。需要实时信息或计算时使用工具，用中文回答。"

# 1. 告诉模型：有哪些工具、参数是什么。
TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_current_time",
            "description": "获取当前日期和时间",
            "parameters": {"type": "object", "properties": {}},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "calculate",
            "description": "计算数学表达式，支持加、减、乘、除和括号",
            "parameters": {
                "type": "object",
                "properties": {
                    "expression": {"type": "string", "description": "例如：(2+3)*4"}
                },
                "required": ["expression"],
            },
        },
    },
]


# 2. 实现工具。这里不用 eval，避免执行模型生成的危险代码。
def get_current_time() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def calculate(expression: str) -> str:
    if len(expression) > 100:
        raise ValueError("表达式过长")

    operations = {
        ast.Add: operator.add,
        ast.Sub: operator.sub,
        ast.Mult: operator.mul,
        ast.Div: operator.truediv,
    }

    def visit(node):
        if isinstance(node, ast.Expression):
            return visit(node.body)
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return node.value
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.UAdd, ast.USub)):
            value = visit(node.operand)
            return value if isinstance(node.op, ast.UAdd) else -value
        if isinstance(node, ast.BinOp) and type(node.op) in operations:
            return operations[type(node.op)](visit(node.left), visit(node.right))
        raise ValueError("只支持数字、加、减、乘、除和括号")

    return str(visit(ast.parse(expression, mode="eval")))


def call_tool(name: str, arguments: dict) -> str:
    if name == "get_current_time":
        return get_current_time()
    if name == "calculate":
        return calculate(arguments["expression"])
    raise ValueError(f"未知工具：{name}")


# 3. Agent Loop：模型如果要求调用工具，就执行工具，再把结果交还给模型。
def run_agent(client: OpenAI, history: list, user_input: str) -> str:
    history.append({"role": "user", "content": user_input})

    for _ in range(6):  # 防止模型无限调用工具
        response = client.chat.completions.create(
            model=MODEL,
            messages=history,
            tools=TOOLS,
            tool_choice="auto",
        )
        message = response.choices[0].message
        history.append(message.model_dump(exclude_none=True))

        if not message.tool_calls:
            return message.content or "（模型没有返回内容）"

        for tool_call in message.tool_calls:
            name = tool_call.function.name
            try:
                arguments = json.loads(tool_call.function.arguments or "{}")
                print(f"  [调用工具] {name}({arguments})")
                result = call_tool(name, arguments)
            except Exception as error:
                result = f"工具执行失败：{error}"

            print(f"  [工具结果] {result}")
            history.append(
                {
                    "role": "tool",
                    "tool_call_id": tool_call.id,
                    "content": str(result),
                }
            )

    return "已达到最大工具调用轮次，请缩小任务范围后重试。"


# 4. 命令行对话。history 就是短期记忆，只保存在本次进程内。
def main():
    if not os.getenv("OPENAI_API_KEY"):
        raise SystemExit("请先设置环境变量 OPENAI_API_KEY")

    client = OpenAI(
        api_key=os.environ["OPENAI_API_KEY"],
        base_url=os.getenv("OPENAI_BASE_URL") or None,
    )
    system_message = {"role": "system", "content": SYSTEM_PROMPT}
    history = [system_message]

    print("极简 Agent 已启动；/clear 清空记忆，/exit 退出。")
    while True:
        try:
            user_input = input("\n你 > ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\n再见！")
            break

        if not user_input:
            continue
        if user_input == "/exit":
            break
        if user_input == "/clear":
            history = [system_message]
            print("记忆已清空。")
            continue

        try:
            print(f"Agent > {run_agent(client, history, user_input)}")
        except Exception as error:
            print(f"请求失败：{error}")


if __name__ == "__main__":
    main()
