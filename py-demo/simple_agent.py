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

from pathlib import Path
from dotenv import load_dotenv


# 默认不覆盖已有变量，因此全局 shell 配置的 Key 优先级更高。
load_dotenv(Path(__file__).resolve().parents[2] / ".env")
client = OpenAI()

MODEL = "deepsek-flash"                  # 换成你要用的模型

# 用本地字典模拟商品价格库，避免依赖真实的外部查询服务
prices = {"蓝牙耳机": 129, "降噪耳机": 299}

# 【Tools】：get_price + tools
def get_price(name):
    """模拟“查询商品价格”工具。

    参数:
        name: 商品名称。
    返回:
        包含商品名和价格的字典；未知商品的价格为 None。
    """
    return {"name": name, "price": prices.get(name)}

# 工具声明/工具注册表：名字 -> (函数, 描述)。遵循 JSON Schema。
tools = [{
    "type": "function",
    "function": {
        "name": "get_price",
        # description 会直接影响模型是否调用、如何调用工具，因此要写清能力边界
        "description": "按商品名称查询单个商品价格，一次只查一个；未知商品返回 null",
        # parameters 描述入参结构；addtitonalProperties=False 禁止模型自行添加未声明字段
        "parameters": {
            "type": "object",
            "properties": {"name": {"type": "string"}},
            "required": ["name"],
            "additionalProperties": False
        }
    }
}]

# 【Context】：messages
# 对话历史，也就是 Agent 的“记忆”，每轮都会把它完整的发给模型。
# system 设定角色与行为约束，user 提出具体任务, 
# assustant：模型的回复，它包含的tool_calls 对应 ReAct的Action
# tool：执行工具后回填的 Observation ，必须通过 tool_call_id 与前面的调用一一对应，模型才知道结果对应哪一次调用
messages = [
    {"role": "system", "content": "你是导购助手。对每个商品分别调用工具查询价格，再进行比较，不要猜测。"},
    {"role": "user", "content": "蓝牙耳机和降噪耳机哪个更便宜？查多少钱？"},
]

# Agent 主循环：每轮把当前上下文发给模型，在根据是否产生 tool_calls 决定下一步。
# 最多执行5轮，防止模型陷入无限工具调用。
# 【LLM】：client.chat.completions.create
# 【Agent Loop】：for _ in range(5)
for _ in range(5):
    response = client.chat.completions.create(
        model=MODEL, messages=messages, tools=tools,
    )
    message = response.choices[0].message

    # 没用工具调用时，说明模型已得出最终答案：打印结果并结束循环
    if not message.tool_calls:
        print("Final:", message.content)
        break   
    
    # 有工具调用时，先把 assistant 这条消息（含 tool_calls）追加进历史。
    # 后续 role="tool" 的结果需要依赖这里的 tool_call_id 与请求一一对应。
    messages.append({
        "role": "assistant", "content": message.content, 
        "tool_calls": [call.model_dump() for call in message.tool_calls]
    }) 

    # 依次执行模型请求的每个工具调用（一次可能请求多个）
    for call in message.tool_calls:
        name = call.function.name
        # args 是 JSON 字符串，需要反序列化为 Python字典
        args = json.loads(call.function.arguments)
        print("Action:", name, args)

        # 执行工具函数，得到结果; 未知工具返回错误信息，避免程序直接崩溃
        result = get_price(args["name"]) if name == "get_price" else {"error": "unknown tool"}
        print("Observation:", result)

        # 把工具结果喂回模型，进入下一轮 Think
        messages.append({
            "role": "tool", "tool_call_id": call.id, "content": json.dumps(result, ensure_ascii=False)
        })
else:
    print("达到最大步数限制，Agent 未能完成任务。")
    
