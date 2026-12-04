"""工具的统一数据结构：JSON Schema 给模型看，handler 由 Python 执行。"""

from dataclasses import dataclass
from typing import Any, Callable


@dataclass(frozen=True, slots=True)
class Tool:
    name: str
    description: str
    parameters: dict[str, Any]
    handler: Callable[..., Any]

    def to_openai_schema(self) -> dict[str, Any]:
        return {
            "type": "function",
            "function": {
                "name": self.name,
                "description": self.description,
                "parameters": self.parameters,
            },
        }
