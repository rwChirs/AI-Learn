"""对话记忆：当前仅保存在内存中，之后可自行替换为 JSON 或 SQLite。"""

from typing import Any

Message = dict[str, Any]


class ConversationMemory:
    def __init__(self, system_prompt: str):
        self._system_message: Message = {"role": "system", "content": system_prompt}
        self._messages: list[Message] = [self._system_message.copy()]

    @property
    def messages(self) -> list[Message]:
        """返回列表副本，避免调用方意外修改内部记忆。"""
        return list(self._messages)

    def add_user(self, content: str) -> None:
        self._messages.append({"role": "user", "content": content})

    def add_assistant(self, message: Message) -> None:
        self._messages.append(message)

    def add_tool_result(self, tool_call_id: str, content: str) -> None:
        self._messages.append(
            {
                "role": "tool",
                "tool_call_id": tool_call_id,
                "content": content,
            }
        )

    def clear(self) -> None:
        self._messages = [self._system_message.copy()]
