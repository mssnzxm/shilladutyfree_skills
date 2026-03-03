# 新罗免税店商品列表采集 Skill

使用方法: `/collect-shilladutyfree [可选: 分类URL]`

## 功能说明

这个skill用于自动化采集新罗网上免税店(https://m.shilladutyfree.cn)的商品列表数据。

## 采集的数据字段

- `url`: 商品详情页链接
- `name`: 商品名称
- `price`: 商品价格(美元+人民币)
- `imgSrc`: 商品图片链接

## 使用示例

```
/collect-shilladutyfree
/collect-shilladutyfree https://m.shilladutyfree.cn/estore/kr/zh/c/79
```

## 实现逻辑

1. 打开目标分类页面(默认为化妆品分类)
2. 使用JavaScript在页面中提取所有商品链接
3. 解析每个商品的名称、价格、图片信息
4. 去重处理
5. 保存为JSON文件

---

<execute>
这是一个用于采集新罗免税店商品列表数据的skill。

任务步骤:
1. 如果用户提供了URL参数，使用该URL；否则使用默认的化妆品分类URL: https://m.shilladutyfree.cn/estore/kr/zh/c/79
2. 调用浏览器MCP工具导航到该页面
3. 使用evaluate_script执行JavaScript提取商品数据
4. 将结果保存为JSON文件，文件名格式: shilladutyfree_products_YYYYMMDD_HHMMSS.json

让我开始执行采集任务。
</execute>
