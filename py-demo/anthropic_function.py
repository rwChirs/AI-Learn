"""Chat Completions:观察 messages 输入、choices 输出和完整历史回传。"""

from openai import OpenAI
from common import arguments,show

# SDK 名称表示接口规范；兼容 OpenAI 协议的 DeepSeek 也可以使用 OpenAI SDK。
# --model 只覆盖模型名, 请求仍发往全局配置的服务地址。

MODEL = "deepseek-flash"

def main():
    #__doc__ 是文件开头的说明文字, arguments()用它生成 —-help 的介绍。
    args = arguments(__doc__, MODEL)
    client = OpenAI() # 直接沿用全局配置
    # system 约束模型如何回答,user 提供本次任务；列表顺序就是对话顺序。
    messages = [
        {"role": "system", "content": "你是商品导购助手。用中文简短回答, 不超过三句话。"},
        {"role": "user", "content": "我想买露营灯,预算200元,优先考虑续航。选购时要看什么？"},
    ]
    
    # 固定演示两轮,第二轮检查模型能否从应用回传的历史中找到用户偏好。
    for turn in range(1,3):
        # max_tokens 非必填，约束本次生成的长度,不是整段对话的上下文容量。
        request = {"model": args.model, "messages": messages, "max_tokens": 4096}
        show(f"第 {turn}轮 / 请求 JSON", request)

        # **request 将字典展开为 create(model=..., messages=..., max_tokens=...)。
        response = client.chat.completions.create(**request)
        # 完整响应还包含模型信息、结束原因和usage，便于对照协议字段。
        show(f"第 {turn} 轮 / 响应 JSON", response)
        
        # choices 是候选结果数组；本例读取第一个候选，而不是把整个响应当文本。
        choice = response.choices[0]
        print("finish_reason：", choice.finish_reason)

        # 本例没有声明工具，只接受正常结束；length 等情况意味着需要检查响应。
        if choice.finish_reason != "stop":
            raise RuntimeError(f"本轮没有正常结束： {choice, finish_reason}")

        print("文本输出：", choice.message.content)
        
        # Chat Completions 由应用保留历史，下一轮重新发送完整 messages。
        messages.append({"role": "assistant", "content": choice.message.content})
        if turn == 1:
            # 第二轮请求中会同时出现 system、首轮 user、assistant 和这条追问。
            messages.append({"role": "user", "content": "刚才我的预算是多少？最看重哪一点？"})


if __name__ == "__main__":
    main()
