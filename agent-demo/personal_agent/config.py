"""从 .env 或系统环境变量读取配置，不依赖第三方包。"""

import os
from dataclasses import dataclass
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def load_env_file(path: Path = PROJECT_ROOT / ".env") -> None:
    """读取简单的 KEY=VALUE 配置，已有系统环境变量优先。"""
    if not path.exists():
        return

    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("export "):
            line = line[7:].lstrip()
        key, separator, value = line.partition("=")
        key = key.strip()
        value = value.strip()
        if not separator or not key:
            continue
        if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
            value = value[1:-1]
        os.environ.setdefault(key, value)


@dataclass(frozen=True)
class Settings:
    mode: str
    api_key: str
    base_url: str
    model: str
    max_steps: int

    @classmethod
    def from_env(cls) -> "Settings":
        load_env_file()
        mode = os.getenv("AGENT_LLM_MODE", "offline").strip().lower()
        if mode not in {"offline", "openai"}:
            raise ValueError("AGENT_LLM_MODE 只能是 offline 或 openai")

        try:
            max_steps = int(os.getenv("AGENT_MAX_STEPS", "6"))
        except ValueError as exc:
            raise ValueError("AGENT_MAX_STEPS 必须是整数") from exc
        if max_steps < 1:
            raise ValueError("AGENT_MAX_STEPS 必须大于等于 1")

        return cls(
            mode=mode,
            api_key=os.getenv("OPENAI_API_KEY", "").strip(),
            base_url=os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1").strip(),
            model=os.getenv("OPENAI_MODEL", "gpt-4o-mini").strip(),
            max_steps=max_steps,
        )
