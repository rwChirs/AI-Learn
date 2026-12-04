"""命令行入口：python main.py"""

import argparse

from personal_agent import Agent
from personal_agent.config import Settings
from personal_agent.llm import OpenAICompatibleLLM, RuleBasedLLM
from personal_agent.tools import CalculatorTool, CurrentTimeTool, ToolRegistry


def build_agent(mode: str | None = None) -> Agent:
    """组装 Agent；自己写代码时通常从这个函数开始修改。"""
    settings = Settings.from_env()
    selected_mode = mode or settings.mode

    tools = ToolRegistry([CalculatorTool(), CurrentTimeTool()])
    if selected_mode == "offline":
        llm = RuleBasedLLM()
    else:
        llm = OpenAICompatibleLLM(
            api_key=settings.api_key,
            model=settings.model,
            base_url=settings.base_url,
        )

    return Agent(llm=llm, tools=tools, max_steps=settings.max_steps)


def main() -> None:
    parser = argparse.ArgumentParser(description="用于学习的轻量个人 Agent")
    parser.add_argument("--mode", choices=("offline", "openai"), help="覆盖 .env 中的模式")
    parser.add_argument("--once", metavar="TEXT", help="只执行一次，例如 --once '计算 1 + 2'")
    args = parser.parse_args()

    try:
        agent = build_agent(args.mode)
    except ValueError as exc:
        parser.error(str(exc))

    if args.once:
        try:
            print(agent.run(args.once))
        except Exception as exc:
            parser.exit(1, f"运行失败: {exc}\n")
        return

    selected_mode = args.mode or Settings.from_env().mode
    print(f"个人 Agent 已启动（{selected_mode} 模式）")
    print("输入 /help 查看命令；普通文本直接回车即可对话。")

    while True:
        try:
            user_input = input("\n你> ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\n再见！")
            break

        if not user_input:
            continue
        if user_input in {"/exit", "/quit"}:
            print("再见！")
            break
        if user_input == "/help":
            print("/tools 查看工具，/clear 清空记忆，/exit 退出")
            continue
        if user_input == "/tools":
            for tool in agent.tools.all():
                print(f"- {tool.name}: {tool.description}")
            continue
        if user_input == "/clear":
            agent.memory.clear()
            print("对话记忆已清空。")
            continue

        try:
            print(f"Agent> {agent.run(user_input)}")
        except Exception as exc:
            # 命令行边界统一展示错误，核心代码仍保留异常便于调试。
            print(f"出错了: {exc}")


if __name__ == "__main__":
    main()
