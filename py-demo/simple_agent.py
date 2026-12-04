"""
极简 Agent Demo - 适合学习与二次开发
=====================================
核心思想：ReAct 模式 (Reason + Act) 循环
  Think   -> LLM 决定下一步：直接回答 or 调用工具
  Act     -> 选择并调用工具
  Execute -> 实际执行工具函数
  Observe -> 把工具结果喂回 LLM，进入下一轮 Think
  循环直到 LLM 不再调用工具，输出最终答案

依赖：pip install openai
兼容任何 OpenAI 协议的 API（官方 / 代理 / 本地模型均可）
"""
import json
from openai import OpenAI

# ============================================================
# 1. 配置 LLM 客户端（Agent 的"大脑"）
# ============================================================
client = OpenAI(
    api_key="your-api-key",            # TODO: 换成你的 key
    base_url="https://api.ofox.ai/v1", # TODO: 换成你的端点（OpenAI 协议即可）
)
MODEL = "gpt-4o-mini"                  # TODO: 换成你要用的模型


# ============================================================
# 2. 定义工具（Agent 的"手脚"）
# ----------------------------------------------------------
# 每个工具 = 一个普通 Python 函数 + 一段给 LLM 看的描述
# 你可以自由增删工具，这就是扩展 Agent 能力的方式
# ============================================================

def calculate(expression: str) -> str:
    """计算数学表达式"""
    try:
        result = eval(expression)  # demo 用途，生产环境请用 ast.literal_eval
        return str(result)
    except Exception as e:
        return f"计算失败: {e}"


def get_current_time() -> str:
    """获取当前时间"""
    from datetime import datetime
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


# ---- 工具注册表：名字 -> (函数, 描述) ----
# 新增工具只需：写一个函数 + 在这里登记，Agent 自动学会使用
TOOLS = {
    "calculate": {
        "func": calculate,
        "description": "计算数学表达式，如 '2 + 3 * 4'。需要做数学计算时使用。",
    },
    "get_current_time": {
        "func": get_current_time,
        "description": "获取当前日期和时间。用户问现在几点、什么日期时使用。",
    },
}

# 转成 LLM function-calling 能理解的 schema 格式
TOOLS_SCHEMA = [
    {
        "type": "function",
        "function": {
            "name": name,
            "description": t["description"],
            # 这里简化了参数定义；复杂工具可加 "parameters": {...JSON Schema...}
            "parameters": {
                "type": "object",
                "properties": {} if name == "get_current_time" else {
                    "expression": {"type": "string", "description": "数学表达式"}
                },
                "required": [] if name == "get_current_time" else ["expression"],
            },
        },
    }
    for name, t in TOOLS.items()
]


# ============================================================
# 3. Agent 核心循环（ReAct）—— 整个 Agent 的灵魂
# ----------------------------------------------------------
# 看懂这个函数，你就懂了 Agent 的工作原理
# ============================================================
def run_agent(user_input: str, max_steps: int = 5) -> str:
    """
    Think -> Act -> Execute -> Observe -> 重复
    直到 LLM 不再调用工具，返回最终答案
    """
    messages = [
        {"role": "system", "content": "你是一个能调用工具的助手。需要计算或查时间时调用对应工具，否则直接回答。"},
        {"role": "user", "content": user_input},
    ]

    for step in range(max_steps):
        print(f"\n{'='*20} 步骤 {step + 1} {'='*20}")

        # ---- [Think] 让 LLM 决定：直接回答 or 调用工具 ----
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            tools=TOOLS_SCHEMA,
        )
        msg = response.choices[0].message

        # ---- [Act] LLM 选择调用工具 ----
        if msg.tool_calls:
            messages.append(msg)  # 记录 assistant 的工具调用意图
            for call in msg.tool_calls:
                name = call.function.name
                args = json.loads(call.function.arguments)
                print(f"[Act]    调用工具: {name}({args})")

                # ---- [Execute] 实际执行工具函数 ----
                result = TOOLS[name]["func"](**args)
                print(f"[Execute] 执行结果: {result}")

                # ---- [Observe] 把结果喂回 LLM，进入下一轮 Think ----
                messages.append({
                    "role": "tool",
                    "tool_call_id": call.id,
                    "content": result,
                })
            # 循环继续：LLM 看到工具结果后再次思考
        else:
            # LLM 不再需要工具，直接给出最终答案 -> 退出循环
            print(f"[Done]   最终回答: {msg.content}")
            return msg.content

    return "（达到最大步数限制，Agent 未能完成任务）"


# ============================================================
# 4. 运行入口
# ============================================================
if __name__ == "__main__":
    print("Agent 启动！试试这些输入：")
    print('  - "现在几点了？"')
    print('  - "帮我算 123 * 456 + 789"')
    print('  - "现在几点？再帮我算一天有多少秒"')
    print("-" * 50)

    # 这里可以换成 input() 做交互式对话
    answer = run_agent("现在几点？再帮我算一下一天有多少秒")
    print(f"\nAgent 最终回复: {answer}")
