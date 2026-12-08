"""Responses 只传本轮 input 用 previous_response_id 延续三轮对话。"""

from pathlib import Path
from openai import OpenAI
from dotenv import load_dotenv
from common import arguments, require_stateful_responses, require_stored_response,show


MODEL = "qwen3.8-flash" # deepseek 暂时不支持 Responses API
load_dotenv(Path(__file__).resolve().parents[1] / ".env.temp", override=True) # 因为全局配置过zsh，这里临时覆盖全局配置。因为把千问的key和url配置在.env.temp了
# override=True 覆盖
  
INSTRUCTIONS = "你是露营行程助手。记住用户提供的行程信息，用中文简短回答，不超过三句话。"

def send_turn(client,model,user_input,previous_response_id):
    # 一次函数调用对应一轮用户输入，不在本地拼接之前的问题和回答。
    request = {
        "model": model,
        # previous_response_id 不继承顶层 instructions，需要每轮传入。
        "instructions": INSTRUCTIONS, # instructions 相当于 system.prompt

        "input": user_input, # input 相当于 user.prompt。只有本轮新增的内容，没有历史 messages
        
        # 要让后续请求引用当前响应，需要 服务端 实际保存它。
        # 省去历史内容的重复传输，不代表历史不再占上下文或不计输入 Token。
        "store": True,
    }

    # 第一轮还没有可引用的响应；之后把上一轮返回的顶层 response.id 传进来。
    if previous_response_id is not None:
        request["previous_response_id"] = previous_response_id

        show("本轮请求 JSON / input 只含新增问题", request)
        response = client.responses.create(**request)
        show("本轮响应 JSON /观察 id、status、output、 usage", response)

        # status 描述本次响应是否完成，未完成时应结合 incomplete_details 检查原因。
        if response.status != "completed":
            raise RuntimeError(f"响应未完成: {response. status}, {response.incomplete_details}")

        # 兼容接口可能忽略 store=True，必须检查响应，不能只看清求是否成功。
        require_stored_response(response)
        print("output 中的 Item 类型：", [item.type for item in response.output])
        
        # output_text 是 SDK 提供的便利属性，会拼接 message 内的输出文本块。
        print("output_text：", response.output_text)
        return response.id # 应用只保存最新响应 ID，不维护完整聊天记录

def main():
    args = arguments(__doc__, MODEL, interactive=True)
    client = OpenAI()

    # ID 续接是服务端能力；当前 DeepSeek 官方接口不支持，先给出明确提示。
    require_stateful_responses(client)
    
    # 这一个变量就是客户端维护的续接状态，初始 None 表示开始一段新对话。
    previous_response_id = None
    
    questions = [
        "我的行程代号是 CAMP-042,  目的地杭州门露营灯预算 200元。请确认这些信息。",
        "刚才的行程代号、目的地和预算分别是什么？",
        "把预算提高 50元，再用一句话复述最新的行程信息。",
    ]
    
    for turn, question in enumerate(questions, 1):
        print(f"\n第 {turn} 轮")
        # 每次都更新为最新响应 ID，使后续轮次沿同一条响应链继续。
        previous_response_id = send_turn(client, args.model, question, previous_response_id)
    
    if args.interactive:
        # 人工追问继续沿用演示结束时的 ID，仍可引用前三轮已经建立的上下文。
        print("\n继续追问(输入 /exit 或按 Ctrl-D 结束）：")
        while True:
            try:
                question = input("你：").strip()
            except(EOFError, KeyboardInterrupt):
                print()
                break
            if question == "/exit":
                break
            # 空输入不发请求，也不改变当前响应 ID。
            if question:
                previous_response_id = send_turn(client, args.model, question, previous_response_id)


if __name__ == "__main__":
    main()
