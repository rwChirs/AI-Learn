"""不使用 eval 的安全四则运算工具。"""

import ast
import math
import operator
from typing import Any

from .base import Tool


class CalculatorTool(Tool):
    name = "calculator"
    description = "计算数学表达式，支持整数、小数、括号和 +、-、*、/。"
    parameters = {
        "type": "object",
        "properties": {
            "expression": {
                "type": "string",
                "description": "要计算的表达式，例如 12 * (3 + 2)",
            }
        },
        "required": ["expression"],
    }

    _binary_operators = {
        ast.Add: operator.add,
        ast.Sub: operator.sub,
        ast.Mult: operator.mul,
        ast.Div: operator.truediv,
    }
    _unary_operators = {ast.UAdd: operator.pos, ast.USub: operator.neg}

    def run(self, expression: str, **_: Any) -> str:
        if not isinstance(expression, str) or not expression.strip():
            raise ValueError("expression 必须是非空字符串")
        if len(expression) > 200:
            raise ValueError("表达式不能超过 200 个字符")

        try:
            tree = ast.parse(expression, mode="eval")
        except SyntaxError as exc:
            raise ValueError("表达式格式不正确") from exc

        result = self._evaluate(tree.body)
        if isinstance(result, float) and not math.isfinite(result):
            raise ValueError("计算结果必须是有限数字")
        if isinstance(result, float):
            return f"{result:.12g}"
        return str(result)

    def _evaluate(self, node: ast.AST) -> int | float:
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in self._binary_operators:
            left = self._evaluate(node.left)
            right = self._evaluate(node.right)
            return self._binary_operators[type(node.op)](left, right)
        if isinstance(node, ast.UnaryOp) and type(node.op) in self._unary_operators:
            return self._unary_operators[type(node.op)](self._evaluate(node.operand))
        raise ValueError("只支持数字、括号和 +、-、*、/ 运算")
