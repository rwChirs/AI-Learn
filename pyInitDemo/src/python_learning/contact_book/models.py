"""联系人数据模型。"""

from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Contact:
    """表示一位联系人。

    Attributes:
        name: 姓名，作为联系人的唯一标识。
        phone: 电话号码。
        note: 可选备注。
    """

    name: str
    phone: str
    note: str = ""

    def __post_init__(self) -> None:
        """创建对象后立即校验数据。

        Raises:
            ValueError: 姓名或电话为空。
        """
        if not self.name.strip():
            raise ValueError("联系人姓名不能为空")
        if not self.phone.strip():
            raise ValueError("联系人电话不能为空")

    def to_dict(self) -> dict[str, str]:
        """转换为方便写入 JSON 的字典。

        Returns:
            包含联系人信息的字典。
        """
        return {"name": self.name, "phone": self.phone, "note": self.note}

    @classmethod
    def from_dict(cls, data: dict[str, str]) -> "Contact":
        """从 JSON 读取出的字典创建联系人。

        Args:
            data: 包含 name、phone 和可选 note 的字典。

        Returns:
            根据字典创建的 Contact 对象。

        Raises:
            KeyError: 缺少 name 或 phone 字段。
            ValueError: 姓名或电话为空。
        """
        return cls(
            name=data["name"],
            phone=data["phone"],
            note=data.get("note", ""),
        )
