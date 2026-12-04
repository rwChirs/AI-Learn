"""工具注册与调度。"""

from collections.abc import Iterable

from ..types import ToolCall
from .base import Tool


class ToolRegistry:
    def __init__(self, tools: Iterable[Tool] = ()) -> None:
        self._tools: dict[str, Tool] = {}
        for tool in tools:
            self.register(tool)

    def register(self, tool: Tool) -> None:
        if not tool.name:
            raise ValueError("工具必须设置 name")
        if tool.name in self._tools:
            raise ValueError(f"工具名称重复: {tool.name}")
        self._tools[tool.name] = tool

    def all(self) -> list[Tool]:
        return list(self._tools.values())

    def schemas(self) -> list[dict]:
        return [tool.schema() for tool in self._tools.values()]

    def execute(self, call: ToolCall) -> str:
        """把工具错误转成文本，让模型有机会修正后续操作。"""
        tool = self._tools.get(call.name)
        if tool is None:
            return f"工具执行失败: 未找到工具 {call.name}"
        try:
            result = tool.run(**call.arguments)
        except Exception as exc:
            return f"工具 {call.name} 执行失败: {exc}"
        return str(result)
