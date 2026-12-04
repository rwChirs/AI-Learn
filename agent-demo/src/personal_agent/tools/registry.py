"""工具注册与分发，避免在 Agent 中不断堆积 if/elif。"""

import json
from collections.abc import Iterable
from typing import Any

from .base import Tool


class ToolRegistry:
    def __init__(self, tools: Iterable[Tool] = ()):
        self._tools: dict[str, Tool] = {}
        for tool in tools:
            self.register(tool)

    def register(self, tool: Tool) -> None:
        if tool.name in self._tools:
            raise ValueError(f"工具重复注册：{tool.name}")
        self._tools[tool.name] = tool

    @property
    def schemas(self) -> list[dict[str, Any]]:
        return [tool.to_openai_schema() for tool in self._tools.values()]

    def execute(self, name: str, arguments: dict[str, Any]) -> str:
        if name not in self._tools:
            raise ValueError(f"未知工具：{name}")

        result = self._tools[name].handler(**arguments)
        if isinstance(result, str):
            return result
        return json.dumps(result, ensure_ascii=False)
