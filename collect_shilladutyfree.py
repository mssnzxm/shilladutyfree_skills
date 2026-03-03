#!/usr/bin/env python3
"""
新罗免税店商品列表采集脚本
============================

使用方法:
    python collect_shilladutyfree.py [URL]

如果不提供URL，默认采集化妆品分类:
https://m.shilladutyfree.cn/estore/kr/zh/c/79

采集的数据保存为JSON文件，文件名包含时间戳。
"""

import json
import sys
import os
from datetime import datetime


def get_output_filename():
    """生成带时间戳的输出文件名"""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    return f"shilladutyfree_products_{timestamp}.json"


def main():
    # 默认URL
    default_url = "https://m.shilladutyfree.cn/estore/kr/zh/c/79"
    url = sys.argv[1] if len(sys.argv) > 1 else default_url

    print(f"=" * 60)
    print(f"新罗免税店商品列表采集工具")
    print(f"=" * 60)
    print(f"目标URL: {url}")
    print()
    print("请按以下步骤操作:")
    print()
    print("1. 在Claude中执行以下操作:")
    print("   - 使用浏览器MCP导航到上述URL")
    print("   - 执行JavaScript提取商品数据")
    print("   - 将结果保存为JSON文件")
    print()
    print("2. 或者直接使用skill: /collect-shilladutyfree")
    print()
    print("=" * 60)
    print()


if __name__ == "__main__":
    main()
