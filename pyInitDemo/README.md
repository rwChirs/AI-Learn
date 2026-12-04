# pyInitDemo

职责：
pyproject.toml：项目的“控制中心”。记录依赖、pytest/Ruff 配置，并把 py-learn 命令关联到 python_learning.main:main。
main.py：命令“调度员”。负责解析 demo、practice、contacts，不处理具体业务。
exercises/basics.py：写好的语法示例；my_practice.py：你的主要练习文件。
contact_book/models.py：定义“联系人长什么样”，例如姓名和电话不能为空。
contact_book/service.py：定义“能做什么”，例如查重、添加、删除、排序。
contact_book/storage.py：定义“数据怎么保存”，专门负责 JSON 读写。
tests/：绕过命令行，直接测试函数和类；测试数据使用临时目录，不污染真实联系人。
.venv/：独立 Python 环境，只存放解释器和依赖，不需要修改里面的文件。


pyInitDemo/
├── pyproject.toml              # 项目配置：依赖、命令入口、pytest、Ruff
├── .venv/                      # 独立 Python 环境，不需要修改
│
├── src/
│   └── python_learning/
│       ├── __init__.py         # 标识这是一个 Python 包
│       ├── __main__.py         # 支持 python -m python_learning
│       ├── main.py             # 命令行总入口，负责分发命令
│       ├── guide.py            # 中文学习指南
│       │
│       ├── exercises/
│       │   ├── basics.py       # 基础语法示例
│       │   └── my_practice.py  # 你的自由练习区
│       │
│       └── contact_book/
│           ├── models.py       # 联系人数据结构及校验
│           ├── service.py      # 添加、删除、查重等业务规则
│           └── storage.py      # JSON 文件读写
│
├── tests/
│   ├── test_basics.py          # 测试基础语法函数
│   └── test_contact_book.py    # 测试联系人功能
│
└── data/
    ├── contacts.example.json   # 项目自带的示例数据
    └── contacts.json           # 运行后生成，保存自己的联系人


main.py 管入口，exercises/ 管练习，contact_book/ 管业务，tests/ 管验证，data/ 管数据

src 里面只放项目的源代码，与测试、数据、配置分开。以后增加爬虫、Web API、数据分析代码时，也可以继续在 python_learning/ 下新建子目录

__init__.py 和 __main__.py 的区别
__init__.py：导入包时执行，主要用来标识“这是一个 Python 包”。
__main__.py：执行 python -m python_learning 时启动，然后调用 main.py 中的 main()。



详细顺序
```
py-learn contacts add 小明 13800138000
```

调用顺序为：
```
main.py::main()
  ↓
main.py::run_contact_command()
  ↓
service.py::ContactBook.add_contact()
  ↓
models.py::Contact.__post_init__()  校验姓名、电话
  ↓
storage.py::load()                 读取已有联系人
  ↓
service.py                         检查是否重名并追加新联系人
  ↓
storage.py::save()                 写入 contacts.json
  ↓
逐层返回 main.py
  ↓
打印“已添加联系人：小明”

```

这里体现了三个层次：

models.py：数据是否合法。
service.py：操作是否符合业务规则。
storage.py：数据如何读取和保存。
这样拆分后，以后把 JSON 换成 SQLite，主要修改 storage.py，不需要重写所有业务代码。

