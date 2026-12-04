"""安全计算工具：只解析数学语法，不使用 eval。"""

import ast
import operator

from .base import Tool


def calculate(expression: str) -> str:
    if len(expression) > 100:
        raise ValueError("表达式过长")

    operations = {
        ast.Add: operator.add,
        ast.Sub: operator.sub,
        ast.Mult: operator.mul,
        ast.Div: operator.truediv,
    }

    def visit(node):
        if isinstance(node, ast.Expression):
            return visit(node.body)
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return node.value
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.UAdd, ast.USub)):
            value = visit(node.operand)
            return value if isinstance(node.op, ast.UAdd) else -value
        if isinstance(node, ast.BinOp) and type(node.op) in operations:
            return operations[type(node.op)](visit(node.left), visit(node.right))
        raise ValueError("只支持数字、加、减、乘、除和括号")

    return str(visit(ast.parse(expression, mode="eval")))


calculator_tool = Tool(
    name="calculate",
    description="计算数学表达式，支持加、减、乘、除和括号",
    parameters={
        "type": "object",
        "properties": {
            "expression": {"type": "string", "description": "例如：(2+3)*4"}
        },
        "required": ["expression"],
        "additionalProperties": False,
    },
    handler=calculate,
)
