"""使用 JSON 文件读取和保存联系人。"""

import json
from pathlib import Path

from python_learning.contact_book.models import Contact


class JsonContactStorage:
    """把联系人保存到本地 JSON 文件。"""

    def __init__(self, file_path: Path) -> None:
        """初始化存储对象。

        Args:
            file_path: JSON 文件路径。
        """
        self.file_path = file_path

    def load(self) -> list[Contact]:
        """从文件加载联系人；文件不存在时返回空列表。

        Returns:
            文件中的联系人列表。

        Raises:
            ValueError: JSON 内容损坏或数据结构不正确。
            OSError: 文件无法读取。
        """
        if not self.file_path.exists():
            return []

        try:
            data = json.loads(self.file_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            raise ValueError(f"联系人文件格式不正确：{self.file_path}") from exc

        if not isinstance(data, list):
            raise ValueError("联系人文件的最外层必须是列表")

        contacts: list[Contact] = []
        for item in data:
            if not isinstance(item, dict):
                raise ValueError("每一位联系人都必须是 JSON 对象")
            try:
                contacts.append(Contact.from_dict(item))
            except (AttributeError, KeyError, TypeError, ValueError) as exc:
                raise ValueError("联系人记录缺少有效字段") from exc
        return contacts

    def save(self, contacts: list[Contact]) -> None:
        """把完整联系人列表写入 JSON 文件。

        Args:
            contacts: 待保存的联系人列表。

        Raises:
            OSError: 目录无法创建或文件无法写入。
        """
        self.file_path.parent.mkdir(parents=True, exist_ok=True)
        payload = [contact.to_dict() for contact in contacts]
        content = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
        self.file_path.write_text(content, encoding="utf-8")
