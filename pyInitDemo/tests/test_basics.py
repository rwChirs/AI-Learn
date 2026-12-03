"""基础语法函数的测试示例。"""

import pytest

from python_learning.exercises.basics import (
    average,
    character_counts,
    fizz_buzz,
    greet,
    is_even,
)


def test_greet_removes_surrounding_whitespace() -> None:
    """欢迎语应使用移除首尾空白后的名字。"""
    assert greet("  小明  ") == "你好，小明！欢迎学习 Python。"


def test_greet_rejects_blank_name() -> None:
    """空白名字应触发明确的异常。"""
    with pytest.raises(ValueError, match="名字不能为空"):
        greet("   ")


@pytest.mark.parametrize(("number", "expected"), [(2, True), (3, False), (0, True)])
def test_is_even(number: int, expected: bool) -> None:
    """验证偶数、奇数和零的判断。"""
    assert is_even(number) is expected


def test_average() -> None:
    """平均值测试可以演示浮点数比较。"""
    assert average([80, 90, 100]) == pytest.approx(90.0)


def test_average_rejects_empty_list() -> None:
    """空列表没有平均值，应抛出异常。"""
    with pytest.raises(ValueError, match="列表不能为空"):
        average([])


def test_character_counts_ignores_whitespace() -> None:
    """字符统计应忽略空格并累计重复字符。"""
    assert character_counts("ab a") == {"a": 2, "b": 1}


@pytest.mark.parametrize(
    ("number", "expected"),
    [(3, "Fizz"), (5, "Buzz"), (15, "FizzBuzz"), (7, "7")],
)
def test_fizz_buzz(number: int, expected: str) -> None:
    """覆盖 FizzBuzz 的四种分支。"""
    assert fizz_buzz(number) == expected
