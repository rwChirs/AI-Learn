"""Agent 内部使用的数据结构。"""

from dataclasses import dataclass, field
from typing import Any


@dataclass(frozen=True)
class ToolCall:
    """一次工具调用，字段与 OpenAI 兼容接口保持对应。"""

    id: str
    name: str
    arguments: dict[str, Any] = field(default_factory=dict)

    def to_openai(self) -> dict[str, Any]:
        """转换成写回对话历史所需的格式。"""
        import json

        return {
            "id": self.id,
            "type": "function",
            "function": {
                "name": self.name,
                "arguments": json.dumps(self.arguments, ensure_ascii=False),
            },
        }


@dataclass(frozen=True)
class LLMResponse:
    """模型既可以返回文本，也可以返回一个或多个工具调用。"""

    content: str = ""
    tool_calls: list[ToolCall] = field(default_factory=list)
