"""自定义工具时，继承 Tool 并实现 run 方法。"""

from abc import ABC, abstractmethod
from typing import Any


class Tool(ABC):
    name: str = ""
    description: str = ""
    parameters: dict[str, Any] = {"type": "object", "properties": {}}

    @abstractmethod
    def run(self, **kwargs: Any) -> str:
        """执行工具并返回字符串，返回值会交给模型继续处理。"""
        raise NotImplementedError

    def schema(self) -> dict[str, Any]:
        """生成 OpenAI 兼容的 function calling 工具描述。"""
        return {
            "type": "function",
            "function": {
                "name": self.name,
                "description": self.description,
                "parameters": self.parameters,
            },
        }
