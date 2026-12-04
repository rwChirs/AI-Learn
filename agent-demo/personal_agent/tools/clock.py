"""读取本地当前时间的示例工具。"""

from datetime import datetime
from typing import Any

from .base import Tool


class CurrentTimeTool(Tool):
    name = "current_time"
    description = "获取运行程序的电脑当前的本地日期、时间和时区。"
    parameters = {"type": "object", "properties": {}}

    def run(self, **_: Any) -> str:
        return datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S %z")
