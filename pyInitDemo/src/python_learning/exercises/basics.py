"""基础语法练习：变量、条件、循环、函数、列表和字典。"""


def greet(name: str) -> str:
    """生成一句欢迎语。

    Args:
        name: 用户名字，首尾空白会被移除。

    Returns:
        包含用户名字的欢迎语。

    Raises:
        ValueError: 名字为空或只包含空白字符。
    """
    cleaned_name = name.strip()
    if not cleaned_name:
        raise ValueError("名字不能为空")
    return f"你好，{cleaned_name}！欢迎学习 Python。"


def is_even(number: int) -> bool:
    """判断整数是否为偶数。

    Args:
        number: 待判断的整数。

    Returns:
        偶数返回 True，奇数返回 False。
    """
    return number % 2 == 0


def average(numbers: list[float]) -> float:
    """计算一组数字的平均值。

    Args:
        numbers: 数字列表。

    Returns:
        列表中数字的平均值。

    Raises:
        ValueError: 列表为空。
    """
    if not numbers:
        raise ValueError("计算平均值时，列表不能为空")
    return sum(numbers) / len(numbers)


def character_counts(text: str) -> dict[str, int]:
    """统计文本中每个非空白字符出现的次数。

    Args:
        text: 待统计的文本。

    Returns:
        以字符为键、出现次数为值的字典。
    """
    counts: dict[str, int] = {}
    for character in text:
        if character.isspace():
            continue
        counts[character] = counts.get(character, 0) + 1
    return counts


def fizz_buzz(number: int) -> str:
    """返回经典的 FizzBuzz 判断结果。

    Args:
        number: 待判断的整数。

    Returns:
        3 的倍数返回 Fizz，5 的倍数返回 Buzz，同时满足返回 FizzBuzz。
    """
    if number % 15 == 0:
        return "FizzBuzz"
    if number % 3 == 0:
        return "Fizz"
    if number % 5 == 0:
        return "Buzz"
    return str(number)


def run_demo() -> None:
    """依次演示本文件中的函数，运行后观察输出即可。"""
    print("=== 1. 变量与函数 ===")
    print(greet("小明"))

    print("\n=== 2. 列表与循环 ===")
    scores = [80, 90, 100]
    print(f"成绩：{scores}")
    print(f"平均分：{average(scores):.1f}")

    print("\n=== 3. 条件判断 ===")
    for number in range(1, 16):
        print(f"{number:>2} -> {fizz_buzz(number)}")

    print("\n=== 4. 字典与字符统计 ===")
    message = "hello python"
    for character, count in character_counts(message).items():
        print(f"{character}: {count}")

    # 练习：试着修改 scores 和 message，然后再次运行 py-learn demo。
