# 天气 ReAct 示例
# 演示模型如何自己决定调用哪些工具、按什么顺序调用：
#   用户提问 -> 模型选择工具 -> 本地执行 -> 结果回填 -> 模型继续决策 -> ... -> 最终回答
# 终端会按轮次打印模型看到的上下文和它做出的决定。

import json
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv(Path(__file__).resolve().parents[2] / ".env")
client = OpenAI()

MODEL_NAME = "deepsek-flash"
MAX_ROUNDS = 8  # 最多执行轮数


def fetch_json(url, params):
    """向指定 URL 发起 GET 请求，并把返回的 JSON 转成 Python 字典。"""
    query = urlencode(params)
    with urlopen(f"{url}?{query}", timeout=10) as response:
        return json.load(response)

def search_city(city):
    """工具1: 按城市名解析成经纬度（Open-Meteo Geocoding API）。"""
    data = fetch_json(
        "https://geocoding-api.open-meteo.com/v1/search", 
        {"name": city, "count": 1, "language": "en"}
    )
    if not data.get("results"):
        return {"error": f"找不到城市: {city}"}
    item = data["results"][0]
    return {key: item[key] for key in ("name", "latitude", "longitude")}

def get_weather(latitude, longitude):
    """工具2: 按经纬度查询实时天气。"""
    data = fetch_json(
        "https://api.open-meteo.com/v1/forecast",
        {
            "latitude": latitude, 
            "longitude": longitude, 
            "current": "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation",
            "timezone": "auto"
        }
    )
    # 把时区和当前天气字段平铺，方便模型理解
    return {"timezone": data["timezone"], **data["current"]}

def make_tool(name, description, parameters):
    """生成一个 Function Calling 工具声明（JSON Schema）。"""
    return {
        "type": "function",
        "function": {
            "name": name,
            "description": description,
            "parameters": {
                "type": "object",
                "properties": parameters,
                # 本示例中所有工具参数都必填：required 与 properties 的 key 保持一致
                "required": list(parameters),
                # 禁止模型传入 schema 之外的多余参数
                "additionalProperties": False
            }
        }
    }

# 工具清单会随每次请求一起发给模型，模型据此决定“要不要调、调哪个、传什么参数”
TOOLS = [
    make_tool(
        "search_city",
        "根据英文城市名查询经纬度，查天气前必须使用",
        {"city": {"type": "string"}}
    ),
    make_tool(
        "get_weather",
        "依据已查询到的经纬度获取实时气温、体感温度、湿度、降水",
        {"latitude": {"type": "number"}, "longitude": {"type": "number"}}
    )   
]

# 工具名 -> 本地函数，模型返回 tool_calls 后由这里真正执行
TOOL_HANDLERS = {"search_city": search_city, "get_weather": get_weather}

SYSTEM_PROMPT = "你是天气助手。先用英文城市名查询坐标，再查询天气；不得编造数据。"
USER_QUESTION = "对比北京和上海现在的天气，哪个更热？给出穿衣建议。"

def print_header():
    """打印本次演示的初始上下文，方便观察模型一开始掌握的信息。"""
    print("=" * 60)
    print("天气助手 · ReAct工具调用演示")
    print("=" * 60)
    print(f"【系统提示】{SYSTEM_PROMPT}")
    print(f"【用户提问】{USER_QUESTION}")
    print("【可用工具】")
    for item in TOOLS:
        function = item["function"]
        print(f" - {function['name']}: {function['description']}")

def run_tool(name, args):
    """执行模型请求的工具；任何异常都会转成错误结果交还给模型。"""
    hander = TOOL_HANDLERS.get(name)
    if handler is None:
        return {"error": f"未知工具：{name}"}
    try:
        return handler(**args)
    except Exception as exc: # 网络错误、参数错误等
        return {"error": str(exc)}

    
def main():
    # 对话历史：每一轮都在这个列表上追加，模型据此“记住”之前的动作和结果
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": USER_QUESTION},
    ]

    print_header()

    for round_no in range(1, MAX_ROUNDS + 1):
        print()
        print("-" * 60)
        print(f"第 {round_no} 轮：模型观察当前上下文，决定下一步")
        print("-" * 60)
        
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=messages,
            tools=TOOLS,
            tool_choice="auto", # 由模型自己决定是否调用工具
        )
        message = response.choices[0].message

        # assistant 消息也要放回历史；tool_calls 里带着后续工具结果需要的id
        messages.append(message.model_dump(exclude_none=True))

        # 模型可能还在调用工具前先输出一段说明，这里原样展示
        if message.content:
            print(f"【模型说明】{message.content}")
        
        # 没有任何 tool_calls，说明模型认为已有足够信息，可以给最终答案
        if not message.tool_calls:
            print()
            print("【最终回答】")
            print(messgae.content)
            return
        
        print(f"【模型决定】本轮调用{len(message.tool_calls)} 个工具")

        for call in messgae.tool_calls:
            name = call.funtion.name
            # arguments 是JSON字符串，先转成字典再执行
            args = json.loads(call.function.arguments)
            print(f" -> 调用 {name}, 参数：{json.dumps(args, ensure_ascii=False)}")

            result = run_tool(name, args)
            print(f" -> 返回 {json.dumps(result, ensure_ascii=False)}")

            # role=tool 的消息通过 tool_call_id 与上面的请求一一对应
            message.append({
                "role": "tool",
                "tool_call_id": call.id,
                "content": json.dumps(result, ensure_ascii=False)
            })
        
        print()
        print(f"【结束】达到最大轮数 {MAX_ROUNDS}，模型仍未给出最终答案")


if __name__ == "__main__":
    main()
 