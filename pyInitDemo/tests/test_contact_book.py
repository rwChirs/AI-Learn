"""联系人模型、业务逻辑和 JSON 存储的测试示例。"""

import json
from pathlib import Path

import pytest

from python_learning.contact_book.models import Contact
from python_learning.contact_book.service import (
    ContactAlreadyExistsError,
    ContactBook,
    ContactNotFoundError,
)
from python_learning.contact_book.storage import JsonContactStorage


def make_book(tmp_path: Path) -> tuple[ContactBook, Path]:
    """创建使用临时文件的项目对象，避免测试修改真实数据。

    Args:
        tmp_path: pytest 自动提供的临时目录。

    Returns:
        联系人簿对象和它的数据文件路径。
    """
    data_file = tmp_path / "contacts.json"
    return ContactBook(JsonContactStorage(data_file)), data_file


def test_add_contact_persists_to_json(tmp_path: Path) -> None:
    """添加后应能从同一个文件重新读取联系人。"""
    book, data_file = make_book(tmp_path)
    book.add_contact("小明", "13800138000", "同学")

    new_book = ContactBook(JsonContactStorage(data_file))
    assert new_book.list_contacts() == [Contact("小明", "13800138000", "同学")]


def test_list_contacts_sorts_by_name(tmp_path: Path) -> None:
    """列表结果应按姓名排序，而不是按添加顺序。"""
    book, _ = make_book(tmp_path)
    book.add_contact("张三", "13800000003")
    book.add_contact("李四", "13800000004")

    assert [contact.name for contact in book.list_contacts()] == ["张三", "李四"]


def test_add_contact_rejects_duplicate_name(tmp_path: Path) -> None:
    """同名联系人不应被重复添加。"""
    book, _ = make_book(tmp_path)
    book.add_contact("小明", "13800138000")

    with pytest.raises(ContactAlreadyExistsError, match="联系人已存在"):
        book.add_contact("小明", "13900139000")


def test_remove_contact(tmp_path: Path) -> None:
    """删除后文件中不应再出现该联系人。"""
    book, _ = make_book(tmp_path)
    book.add_contact("小明", "13800138000")

    removed = book.remove_contact("小明")

    assert removed.name == "小明"
    assert book.list_contacts() == []


def test_remove_missing_contact(tmp_path: Path) -> None:
    """删除不存在的联系人应给出业务异常。"""
    book, _ = make_book(tmp_path)
    with pytest.raises(ContactNotFoundError, match="找不到联系人"):
        book.remove_contact("不存在")


def test_empty_file_returns_no_contacts(tmp_path: Path) -> None:
    """文件不存在代表空联系人簿，而不是错误。"""
    book, data_file = make_book(tmp_path)
    assert not data_file.exists()
    assert book.list_contacts() == []


def test_invalid_json_has_friendly_error(tmp_path: Path) -> None:
    """损坏的 JSON 应转换成初学者容易理解的异常。"""
    book, data_file = make_book(tmp_path)
    data_file.write_text("{broken", encoding="utf-8")

    with pytest.raises(ValueError, match="文件格式不正确"):
        book.list_contacts()


def test_save_uses_readable_chinese_json(tmp_path: Path) -> None:
    """保存中文时应直接显示中文，而不是 Unicode 转义。"""
    book, data_file = make_book(tmp_path)
    book.add_contact("小明", "13800138000")

    data = json.loads(data_file.read_text(encoding="utf-8"))
    assert data[0]["name"] == "小明"
    assert "小明" in data_file.read_text(encoding="utf-8")
