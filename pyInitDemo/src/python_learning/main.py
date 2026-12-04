"""命令行入口：把用户输入交给对应的练习或联系人功能。"""

import argparse
import sys
from collections.abc import Sequence
from pathlib import Path

from python_learning.contact_book.service import ContactBook, ContactBookError
from python_learning.contact_book.storage import JsonContactStorage
from python_learning.exercises import my_practice
from python_learning.exercises.basics import greet, run_demo
from python_learning.guide import print_guide

DEFAULT_DATA_FILE = Path("data/contacts.json")


def build_parser() -> argparse.ArgumentParser:
    """创建命令行参数解析器。

    Returns:
        配置好全部子命令的解析器。
    """
    parser = argparse.ArgumentParser(
        prog="py-learn",
        description="一个边运行、边修改、边学习的 Python 示例项目。",
    )
    parser.add_argument(
        "--data-file",
        type=Path,
        default=DEFAULT_DATA_FILE,
        help="联系人 JSON 文件路径（默认：data/contacts.json）",
    )
    subparsers = parser.add_subparsers(dest="command")

    hello_parser = subparsers.add_parser("hello", help="打印欢迎语")
    hello_parser.add_argument("name", nargs="?", default="朋友", help="你的名字")

    subparsers.add_parser("demo", help="运行基础语法示例")
    subparsers.add_parser("practice", help="运行自由练习区")
    subparsers.add_parser("guide", help="显示上手指南")

    contacts_parser = subparsers.add_parser("contacts", help="管理联系人")
    contacts_subparsers = contacts_parser.add_subparsers(
        dest="contact_command",
        required=True,
    )

    add_parser = contacts_subparsers.add_parser("add", help="添加联系人")
    add_parser.add_argument("name", help="联系人姓名")
    add_parser.add_argument("phone", help="联系人电话")
    add_parser.add_argument("--note", default="", help="可选备注")

    contacts_subparsers.add_parser("list", help="列出全部联系人")

    remove_parser = contacts_subparsers.add_parser("remove", help="删除联系人")
    remove_parser.add_argument("name", help="待删除联系人的姓名")

    return parser


def run_contact_command(args: argparse.Namespace) -> int:
    """执行联系人子命令。

    Args:
        args: argparse 解析出的命令行参数。

    Returns:
        成功返回 0，业务或文件操作失败返回 1。
    """
    book = ContactBook(JsonContactStorage(args.data_file))

    try:
        if args.contact_command == "list":
            contacts = book.list_contacts()
            if not contacts:
                print("还没有联系人，先用 contacts add 添加一位吧。")
            for contact in contacts:
                note = f"｜备注：{contact.note}" if contact.note else ""
                print(f"{contact.name}｜电话：{contact.phone}{note}")
        elif args.contact_command == "add":
            contact = book.add_contact(args.name, args.phone, args.note)
            print(f"已添加联系人：{contact.name}")
        elif args.contact_command == "remove":
            contact = book.remove_contact(args.name)
            print(f"已删除联系人：{contact.name}")
    except (ContactBookError, OSError, ValueError) as exc:
        print(f"错误：{exc}", file=sys.stderr)
        return 1

    return 0


def main(argv: Sequence[str] | None = None) -> int:
    """解析参数并启动对应功能。

    Args:
        argv: 可选参数列表，不传时读取真实命令行参数。

    Returns:
        程序退出状态码，0 表示成功。
    """
    parser = build_parser()
    args = parser.parse_args(argv)

    if args.command in (None, "guide"):
        print_guide()
        return 0

    if args.command == "demo":
        run_demo()
        return 0

    if args.command == "practice":
        my_practice.run_my_practice()
        return 0

    if args.command == "hello":
        try:
            print(greet(args.name))
        except ValueError as exc:
            print(f"错误：{exc}", file=sys.stderr)
            return 1
        return 0

    if args.command == "contacts":
        return run_contact_command(args)

    return 0
