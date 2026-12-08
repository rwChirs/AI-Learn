"""Anthropic Messages国顶层 system、必填 max_tokens国以及 content 内容块。"""

from anthropic import Anthropic
from common import arguments,show

MODEL = "deepseek-flash" # 当前全局地址使用 DeepSeek 的 Anthropic 兼容接口
SYSTEM = "你是商品导购助半。用中文简短回答,不超过三句话。"

def main():
    args = arguments(__doc_, MODEL)
    client = Anthropic()
    # messages 中保存 user 和assistant 消息,系统规则单独使用顶层 system。
    messages = [{
        "role": "user",
        "content": "我想买露营灯,预算200元,优先考虑续航。选购时要看什么？",
    }]

    # 用相同的选购任务演示两轮,便于与Chat Completions 的消息结构对照。
    for turn in range(1,3):
        request = {
            "model": args.model,
            "max_tokens": 1024, # Messages API 必填,约束本次生成的最大长度
            "system": SYSTEM, # system 在顶层,不放在 messages 数组里
            "messages": messages,
        }
        
        show(f"第 {turn} 轮 / 请求 JSON", request)
        response = client.messages.create(**request)

        show(f"第 {turn} 轮 / 响应 JSON", response)
        print("stop_reason:", response.stop_reason)
        
        # 本例只演示文本生成, 预期end_turn; max_tokens 等状态需要另行处理。
        if response.stop_reason != "end_turn":
            raise RuntimeError(f"本轮没有正常结束:{response.stop_reason}")

        # content 是内容块数组，不能把 response.content 当成一个文本字符串。
        # 展示时只读取 text 块，回传历史时仍保留全部内容块。
        for block in response.content:
            if block.type == "text":
                print("文本块:", block.text)
        
        # Messages API 同样需要应用维护完整历史，保留整个 content 数组。
        messages.append({
            "role":"assistant",
            # model_dump 将 SDK 内容块转为输入消息可以使用的字典，保持原顺序。
            "content": [block.model_dump(exclude_none=True) for block in response.content],
        })
        if turn == 1:
            # 下一次请求携带首轮问答和这条追问，模型才能知道“刚才”指的是什么。
            messages.append({"role": "user", "content": "刚才我的预算是多少？最看重哪一点？"})

if __name__ == "__main__":
    main()
