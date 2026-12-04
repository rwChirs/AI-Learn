"""当前时间工具。"""

from datetime import datetime

from .base import Tool


def get_current_time() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


clock_tool = Tool(
    name="get_current_time",
    description="获取当前日期和时间",
    parameters={"type": "object", "properties": {}, "additionalProperties": False},
    handler=get_current_time,
)
