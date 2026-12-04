import unittest
from datetime import datetime

from personal_agent.tools import CalculatorTool, CurrentTimeTool, ToolRegistry
from personal_agent.types import ToolCall


class ToolTests(unittest.TestCase):
    def setUp(self) -> None:
        self.calculator = CalculatorTool()

    def test_calculator_respects_precedence(self) -> None:
        self.assertEqual(self.calculator.run(expression="12 * (3 + 2)"), "60")
        self.assertEqual(self.calculator.run(expression="-7 / 2"), "-3.5")

    def test_calculator_rejects_code_and_unsupported_operators(self) -> None:
        with self.assertRaises(ValueError):
            self.calculator.run(expression="__import__('os').system('pwd')")
        with self.assertRaises(ValueError):
            self.calculator.run(expression="2 ** 8")

    def test_registry_returns_tool_error_as_observation(self) -> None:
        registry = ToolRegistry([self.calculator])

        result = registry.execute(ToolCall("call-1", "calculator", {"expression": "1 / 0"}))
        missing = registry.execute(ToolCall("call-2", "missing", {}))

        self.assertIn("执行失败", result)
        self.assertIn("未找到工具", missing)

    def test_tool_schema_and_current_time(self) -> None:
        schema = self.calculator.schema()
        current_time = CurrentTimeTool().run()

        self.assertEqual(schema["function"]["name"], "calculator")
        self.assertIn("expression", schema["function"]["parameters"]["properties"])
        self.assertIn(str(datetime.now().year), current_time)


if __name__ == "__main__":
    unittest.main()
