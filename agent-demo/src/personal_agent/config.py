"""集中管理环境变量和 Agent 配置。"""

import os
from dataclasses import dataclass

from dotenv import load_dotenv

DEFAULT_SYSTEM_PROMPT = "你是一个简洁的个人助理。需要实时信息或计算时使用工具，用中文回答。"


@dataclass(frozen=True, slots=True)
class Settings:
    api_key: str
    model: str = "gpt-4o-mini"
    base_url: str | None = None
    max_tool_rounds: int = 6
    system_prompt: str = DEFAULT_SYSTEM_PROMPT

    @classmethod
    def from_env(cls) -> "Settings":
        load_dotenv()

        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            raise ValueError("缺少 OPENAI_API_KEY，请复制 .env.example 为 .env 并填写。")

        try:
            max_tool_rounds = int(os.getenv("AGENT_MAX_TOOL_ROUNDS", "6"))
        except ValueError as error:
            raise ValueError("AGENT_MAX_TOOL_ROUNDS 必须是整数。") from error

        if max_tool_rounds < 1:
            raise ValueError("AGENT_MAX_TOOL_ROUNDS 必须大于 0。")

        return cls(
            api_key=api_key,
            model=os.getenv("OPENAI_MODEL") or "gpt-4o-mini",
            base_url=os.getenv("OPENAI_BASE_URL") or None,
            max_tool_rounds=max_tool_rounds,
        )
