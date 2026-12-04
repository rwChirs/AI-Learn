"""模型层：离线规则模型用于学习，OpenAI 兼容模型用于真实对话。"""

import json
import re
from abc import ABC, abstractmethod
from itertools import count
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from .types import LLMResponse, ToolCall


class BaseLLM(ABC):
    """接入其他模型时，只需实现这个接口。"""

    @abstractmethod
    def generate(
        self, messages: list[dict[str, Any]], tools: list[dict[str, Any]]
    ) -> LLMResponse:
        raise NotImplementedError


class RuleBasedLLM(BaseLLM):
    """不调用网络的演示模型，只识别计算和时间两个意图。"""

    def __init__(self) -> None:
        self._call_ids = count(1)

    def generate(
        self, messages: list[dict[str, Any]], tools: list[dict[str, Any]]
    ) -> LLMResponse:
        available_tools = {item["function"]["name"] for item in tools}
        last_message = messages[-1] if messages else {}

        # 工具结果写回历史后，第二次调用模型会从这里生成最终回答。
        if last_message.get("role") == "tool":
            return LLMResponse(
                content=f"离线 Agent 收到工具结果：{last_message.get('content', '')}"
            )

        user_text = next(
            (
                str(message.get("content", ""))
                for message in reversed(messages)
                if message.get("role") == "user"
            ),
            "",
        )

        if "时间" in user_text or "几点" in user_text:
            if "current_time" in available_tools:
                return self._call("current_time", {})

        expression = self._extract_expression(user_text)
        if expression and "calculator" in available_tools:
            return self._call("calculator", {"expression": expression})

        return LLMResponse(
            content=(
                "当前是离线规则模型。可以试试：‘计算 12 * (3 + 2)’或‘现在几点’。"
                "配置 OPENAI_API_KEY 并切换到 openai 模式后，可进行自由对话。"
            )
        )

    def _call(self, name: str, arguments: dict[str, Any]) -> LLMResponse:
        return LLMResponse(
            tool_calls=[
                ToolCall(
                    id=f"offline-{next(self._call_ids)}",
                    name=name,
                    arguments=arguments,
                )
            ]
        )

    @staticmethod
    def _extract_expression(text: str) -> str:
        text = text.strip()
        match = re.fullmatch(r"(?:计算|算一下)\s*([0-9+\-*/().\s]+)", text)
        if match:
            return match.group(1).strip()
        if re.fullmatch(r"[0-9+\-*/().\s]+", text) and re.search(r"\d", text):
            return text
        return ""


class OpenAICompatibleLLM(BaseLLM):
    """通过标准库请求 OpenAI 兼容的 /chat/completions 接口。"""

    def __init__(
        self,
        api_key: str,
        model: str,
        base_url: str = "https://api.openai.com/v1",
        timeout: int = 60,
    ) -> None:
        if not api_key:
            raise ValueError("openai 模式需要设置 OPENAI_API_KEY")
        if not model:
            raise ValueError("openai 模式需要设置 OPENAI_MODEL")
        self.api_key = api_key
        self.model = model
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout

    def generate(
        self, messages: list[dict[str, Any]], tools: list[dict[str, Any]]
    ) -> LLMResponse:
        payload = {
            "model": self.model,
            "messages": messages,
            "tools": tools,
            "tool_choice": "auto",
        }
        request = Request(
            url=f"{self.base_url}/chat/completions",
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={
                "Authorization": f"Bearer {self.api_key}",
                "Content-Type": "application/json",
            },
            method="POST",
        )

        try:
            with urlopen(request, timeout=self.timeout) as response:
                data = json.loads(response.read().decode("utf-8"))
        except HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace")[:500]
            raise RuntimeError(f"模型接口返回 HTTP {exc.code}: {detail}") from exc
        except URLError as exc:
            raise RuntimeError(f"无法连接模型接口: {exc.reason}") from exc
        except json.JSONDecodeError as exc:
            raise RuntimeError("模型接口返回的不是有效 JSON") from exc

        try:
            message = data["choices"][0]["message"]
            tool_calls = [self._parse_tool_call(item) for item in message.get("tool_calls") or []]
            return LLMResponse(content=message.get("content") or "", tool_calls=tool_calls)
        except (KeyError, IndexError, TypeError, ValueError) as exc:
            raise RuntimeError(f"无法解析模型响应: {exc}") from exc

    @staticmethod
    def _parse_tool_call(item: dict[str, Any]) -> ToolCall:
        function = item["function"]
        raw_arguments = function.get("arguments") or "{}"
        arguments = json.loads(raw_arguments) if isinstance(raw_arguments, str) else raw_arguments
        if not isinstance(arguments, dict):
            raise ValueError("工具参数必须是 JSON 对象")
        return ToolCall(id=item["id"], name=function["name"], arguments=arguments)
