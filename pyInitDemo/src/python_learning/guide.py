"""显示项目的使用方法和推荐学习顺序。"""

GETTING_STARTED = """
============================================================
              欢迎使用 Python 学习项目
============================================================

【第一次运行】
  python3 -m venv .venv
  source .venv/bin/activate
  python -m pip install -e ".[dev]"

【常用命令】
  py-learn guide                 显示这份指南
  py-learn demo                  运行基础语法示例
  py-learn practice              运行你的自由练习代码
  py-learn hello 小明             运行一个简单的函数

【联系人小程序】
  py-learn contacts add 小明 13800138000 --note "Python 同学"
  py-learn contacts list
  py-learn contacts remove 小明

  数据默认保存在 data/contacts.json。
  也可以读取项目自带的示例数据：
  py-learn --data-file data/contacts.example.json contacts list

【测试与代码检查】
  pytest                         运行全部测试
  pytest tests/test_basics.py    只运行基础语法测试
  ruff check .                   检查常见代码问题
  ruff format .                  自动整理代码格式

【推荐学习顺序】
  1. exercises/basics.py         变量、条件、循环、函数、列表、字典
  2. exercises/my_practice.py    自由练习区，从这里开始写自己的代码
  3. contact_book/models.py      dataclass 与数据校验
  4. contact_book/storage.py     JSON 文件读写与异常处理
  5. contact_book/service.py     类、业务逻辑与自定义异常
  6. main.py                     argparse 命令行参数与程序入口
  7. tests/                      pytest 测试与临时目录

【小练习建议】
  - 给 Contact 增加 email 字段，并同步修改 JSON 和测试。
  - 给联系人小程序增加 search 命令，按姓名关键字搜索。
  - 给 basics.py 增加求最大值、列表去重等函数，并编写测试。
"""


def print_guide() -> None:
    """把上手指南打印到终端。"""
    print(GETTING_STARTED)
