"""联系人业务逻辑：添加、查询、删除，以及重复姓名检查。"""

from python_learning.contact_book.models import Contact
from python_learning.contact_book.storage import JsonContactStorage


class ContactBookError(Exception):
    """联系人业务的通用异常。"""


class ContactAlreadyExistsError(ContactBookError):
    """尝试添加同名联系人时抛出。"""


class ContactNotFoundError(ContactBookError):
    """找不到指定联系人时抛出。"""


class ContactBook:
    """提供联系人管理功能，并把文件读写交给存储对象。"""

    def __init__(self, storage: JsonContactStorage) -> None:
        """初始化联系人簿。

        Args:
            storage: 负责持久化联系人的存储对象。
        """
        self._storage = storage

    def list_contacts(self) -> list[Contact]:
        """按姓名排序并返回所有联系人。

        Returns:
            排序后的联系人列表。
        """
        return sorted(
            self._storage.load(),
            key=lambda contact: contact.name.casefold(),
        )

    def add_contact(self, name: str, phone: str, note: str = "") -> Contact:
        """添加联系人并保存到文件。

        Args:
            name: 姓名，不允许与已有联系人重名。
            phone: 电话号码。
            note: 可选备注。

        Returns:
            新创建的联系人。

        Raises:
            ContactAlreadyExistsError: 已存在同名联系人。
            ValueError: 姓名或电话为空。
        """
        contact = Contact(name=name.strip(), phone=phone.strip(), note=note.strip())
        contacts = self._storage.load()
        if any(item.name.casefold() == contact.name.casefold() for item in contacts):
            raise ContactAlreadyExistsError(f"联系人已存在：{contact.name}")

        contacts.append(contact)
        self._storage.save(contacts)
        return contact

    def remove_contact(self, name: str) -> Contact:
        """删除指定姓名的联系人。

        Args:
            name: 待删除联系人的姓名。

        Returns:
            被删除的联系人。

        Raises:
            ContactNotFoundError: 找不到同名联系人。
        """
        contacts = self._storage.load()
        for contact in contacts:
            if contact.name.casefold() == name.strip().casefold():
                remaining = [item for item in contacts if item != contact]
                self._storage.save(remaining)
                return contact

        raise ContactNotFoundError(f"找不到联系人：{name}")
