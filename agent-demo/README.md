# 个人 Agent 基础 Demo

这是一个用于学习个人 Agent 开发的最小项目，使用 **Python 3.10+**，运行时不依赖第三方包。

项目包含五个核心部分：**Agent 循环、模型接口、工具系统、对话记忆、命令行入口**。默认使用离线规则模型，无需 API Key；也预留了 OpenAI 兼容的 `/chat/completions` 接口。

## 1. 目录结构

```text
agent-demo/
├── main.py                     # 命令行入口：接收输入、组装 Agent、展示结果
├── README.md                   # 项目目录、流程链路与二次开发说明
├── pyproject.toml              # Python 项目元数据与打包配置
├── .env.example                # 环境变量配置示例
├── .gitignore                  # Git 忽略规则
│
├── personal_agent/             # Agent 核心源码包
│   ├── __init__.py             # 对外导出 Agent 等核心类型
│   ├── agent.py                # Agent 核心循环
│   ├── llm.py                  # 模型接口、离线模型、OpenAI 兼容模型
│   ├── memory.py               # 进程内对话记忆
│   ├── config.py               # .env 与环境变量读取
│   ├── types.py                # ToolCall、LLMResponse 数据结构
│   │
│   └── tools/                  # 工具系统
│       ├── __init__.py         # 对外导出内置工具与注册器
│       ├── base.py             # Tool 抽象基类与工具 Schema
│       ├── registry.py         # 工具注册、查找、执行与异常处理
│       ├── calculator.py       # 安全四则运算工具，不使用 eval
│       └── clock.py            # 当前本地时间工具
│
└── tests/                      # 自动化测试
    ├── test_agent.py           # Agent 工具调用、记忆与最大步数测试
    └── test_tools.py           # 计算器、时间工具与注册器测试
```

说明：

- `__pycache__/`、`.DS_Store` 等运行缓存或系统文件不属于源码结构。
- `.workbuddy/` 用于保存项目工作记录，不参与 Agent 运行。
- `.env` 由 `.env.example` 复制而来，用于保存个人配置，不应提交到 Git。

## 2. 核心模块职责

| 模块 | 主要职责 | 二次开发场景 |
| --- | --- | --- |
| `main.py` | 读取配置，创建模型、工具和 Agent，提供交互命令 | 修改启动参数、注册新工具 |
| `agent.py` | 驱动模型调用和工具执行，控制最大步数 | 修改 Agent 决策流程、增加日志或人工确认 |
| `llm.py` | 统一不同模型的输入输出 | 接入新的模型服务 |
| `memory.py` | 保存 system、user、assistant、tool 消息 | 扩展 JSON、SQLite 等持久化记忆 |
| `types.py` | 定义模型响应与工具调用的数据结构 | 增加元数据、引用来源等字段 |
| `tools/base.py` | 定义工具名称、说明、参数和执行接口 | 继承 `Tool` 创建自定义工具 |
| `tools/registry.py` | 根据工具名称查找并执行工具 | 增加权限、超时、审计等通用能力 |
| `config.py` | 加载 `.env` 和系统环境变量 | 增加新的配置项 |

## 3. 核心对象之间的关系

```text
Agent
├── llm: BaseLLM
│   ├── RuleBasedLLM          # 离线演示，不访问网络
│   └── OpenAICompatibleLLM   # 调用真实模型接口
│
├── tools: ToolRegistry
│   ├── CalculatorTool
│   └── CurrentTimeTool
│
├── memory: ConversationMemory
│
└── max_steps: int            # 防止工具调用无限循环
```

`Agent` 不直接依赖某个具体模型或具体工具，而是通过 `BaseLLM` 和 `ToolRegistry` 调用它们，因此可以分别替换模型、工具和记忆实现。

## 4. Agent 整体流程链路

```mermaid
flowchart TD
    A[用户输入] --> B[main.py 接收输入]
    B --> C[调用 Agent.run]
    C --> D[Memory 添加 user 消息]
    D --> E{未超过 max_steps?}

    E -- 否 --> X[抛出达到最大执行步数异常]
    E -- 是 --> F[调用 LLM.generate]
    F --> G[传入 messages 和 tools schemas]
    G --> H{模型是否请求工具?}

    H -- 是 --> I[Memory 添加 assistant 工具调用消息]
    I --> J[ToolRegistry.execute 执行工具]
    J --> K{工具存在且执行成功?}

    K -- 是 --> L[得到工具结果字符串]
    K -- 否 --> M[得到错误说明字符串]
    L --> N[Memory 添加 tool 消息]
    M --> N
    N --> E

    H -- 否且有文本 --> O[Memory 添加 assistant 消息]
    O --> P[返回最终回答]
    H -- 否且无文本 --> Q[抛出模型空响应异常]
```

这里的关键是：**工具不会直接回答用户，工具结果会作为 `tool` 消息写回对话历史，然后再次调用模型，由模型生成最终回答。**

## 5. 一次工具调用的时序

```mermaid
sequenceDiagram
    actor U as 用户
    participant M as main.py
    participant A as Agent
    participant Mem as ConversationMemory
    participant L as BaseLLM
    participant R as ToolRegistry
    participant T as Tool

    U->>M: 输入任务
    M->>A: run(user_input)
    A->>Mem: add_user(user_input)

    loop 最多 max_steps 次
        A->>Mem: 读取 messages
        A->>L: generate(messages, tool_schemas)

        alt 模型返回 tool_calls
            A->>Mem: add_assistant(content, tool_calls)
            loop 每个工具调用
                A->>R: execute(tool_call)
                R->>T: run(**arguments)
                T-->>R: 结果或异常
                R-->>A: 工具结果或错误文本
                A->>Mem: add_tool(call_id, name, result)
            end
        else 模型返回最终文本
            A->>Mem: add_assistant(content)
            A-->>M: 最终回答
            M-->>U: 展示回答
        end
    end
```

## 6. 示例：计算 `12 * (3 + 2)`

用户执行：

```bash
python3 main.py --once "计算 12 * (3 + 2)"
```

实际链路如下：

1. `main.py` 调用 `Agent.run()`。
2. `ConversationMemory` 保存一条 `user` 消息。
3. 离线模式下的 `RuleBasedLLM` 识别出计算意图。
4. 模型层返回 `ToolCall(name="calculator", arguments={"expression": "12 * (3 + 2)"})`。
5. `Agent` 先保存一条包含 `tool_calls` 的 `assistant` 消息。
6. `ToolRegistry` 找到 `CalculatorTool` 并调用其 `run()` 方法。
7. 计算器返回字符串 `"60"`。
8. `Agent` 将 `"60"` 保存为一条 `tool` 消息。
9. `Agent` 再次调用模型，并传入完整对话历史。
10. 模型生成最终文本，保存为 `assistant` 消息并返回给用户。

简化后的消息链路：

```text
system
  └─ 你是一个简洁、可靠的个人助手……

user
  └─ 计算 12 * (3 + 2)

assistant
  └─ tool_calls: calculator(expression="12 * (3 + 2)")

tool
  ├─ tool_call_id: offline-1
  ├─ name: calculator
  └─ content: 60

assistant
  └─ 离线 Agent 收到工具结果：60
```

## 7. 模型调用链路

### 离线模式

```text
用户输入
  → RuleBasedLLM 识别固定意图
  → 构造 ToolCall 或普通文本
  → Agent 继续执行后续流程
```

离线模型只是用于学习流程的规则实现，不具备真正的大语言模型理解能力。目前支持：

- `计算 12 * (3 + 2)`
- `1 + 2`
- `现在几点`

### OpenAI 兼容模式

```text
.env / 系统环境变量
  → Settings.from_env()
  → main.py 创建 OpenAICompatibleLLM
  → POST {OPENAI_BASE_URL}/chat/completions
  → 解析 content 或 tool_calls
  → 统一转换为 LLMResponse
  → Agent 继续执行后续流程
```

配置方法：

```bash
cp .env.example .env
```

修改 `.env`：

```ini
AGENT_LLM_MODE=openai
OPENAI_API_KEY=你的密钥
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=你的模型名称
AGENT_MAX_STEPS=6
```

## 8. 对话记忆链路

`ConversationMemory` 当前是**进程内短期记忆**：

- 每次 `Agent.run()` 都会保留之前的 user、assistant 和 tool 消息。
- 每次调用模型时，都会在历史消息前加上 system 消息。
- 返回消息副本，避免外部意外修改内部历史。
- `/clear` 会清空当前对话，但保留 system 提示词。
- 程序退出后，记忆会消失。

```text
用户输入 → 添加 user 消息
模型工具调用 → 添加 assistant + tool_calls 消息
工具执行完成 → 添加 tool 消息
模型最终回答 → 添加 assistant 消息
```

## 9. 如何添加自己的工具

### 第一步：继承 `Tool`

在 `personal_agent/tools/` 中新建文件，定义名称、说明、参数 Schema 和 `run()`：

```python
from typing import Any

from .base import Tool


class HelloTool(Tool):
    name = "hello"
    description = "向指定名字打招呼。"
    parameters = {
        "type": "object",
        "properties": {
            "name": {"type": "string", "description": "对方的名字"}
        },
        "required": ["name"],
    }

    def run(self, name: str, **_: Any) -> str:
        return f"你好，{name}！"
```

### 第二步：注册工具

在 `main.py` 中导入 `HelloTool`，然后加入注册器：

```python
tools = ToolRegistry([
    CalculatorTool(),
    CurrentTimeTool(),
    HelloTool(),
])
```

注册后，工具的 Schema 会自动传给模型，模型返回对应 `tool_calls` 时，`ToolRegistry` 会自动查找并执行它。

## 10. 运行与验证

```bash
# 交互模式
python3 main.py

# 单次任务
python3 main.py --once "计算 12 * (3 + 2)"
python3 main.py --once "现在几点"

# 查看命令行参数
python3 main.py --help

# 运行全部测试
python3 -m unittest discover -s tests -v
```

交互模式支持以下命令：

| 命令 | 作用 |
| --- | --- |
| `/tools` | 查看已注册工具 |
| `/clear` | 清空当前对话记忆 |
| `/help` | 查看帮助 |
| `/exit` 或 `/quit` | 退出程序 |
