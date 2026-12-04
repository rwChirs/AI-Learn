"""最基础的进程内对话记忆。"""

from copy import deepcopy
from typing import Any

from .types import ToolCall


class ConversationMemory:
    """保存当前会话；程序退出后记录会消失。"""

    def __init__(self, system_prompt: str) -> None:
        self.system_prompt = system_prompt
        self._messages: list[dict[str, Any]] = []

    @property
    def messages(self) -> list[dict[str, Any]]:
        """返回副本，避免调用方意外修改历史。"""
        system_message = {"role": "system", "content": self.system_prompt}
        return [system_message, *deepcopy(self._messages)]

    def add_user(self, content: str) -> None:
        self._messages.append({"role": "user", "content": content})

    def add_assistant(
        self, content: str = "", tool_calls: list[ToolCall] | None = None
    ) -> None:
        message: dict[str, Any] = {"role": "assistant", "content": content}
        if tool_calls:
            message["tool_calls"] = [call.to_openai() for call in tool_calls]
        self._messages.append(message)

    def add_tool(self, call_id: str, name: str, content: str) -> None:
        self._messages.append(
            {
                "role": "tool",
                "tool_call_id": call_id,
                "name": name,
                "content": content,
            }
        )

    def clear(self) -> None:
        self._messages.clear()
