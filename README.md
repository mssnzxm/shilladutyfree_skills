# 新罗免税店商品数据采集项目

## 项目概述

本项目用于采集新罗网上免税店(https://m.shilladutyfree.cn)的商品数据。

## 采集成功经验 (重要!)

### 2026-03-03 首次采集成功记录

#### 采集方案

1. **目标网站**: 新罗网上免税店 - 化妆品分类
   - URL: https://m.shilladutyfree.cn/estore/kr/zh/c/79

2. **使用工具**:
   - Chrome DevTools MCP (浏览器操作)
   - JavaScript (页面数据提取)

3. **采集策略**:
   - ✅ 从商品列表页直接提取数据 (绕过详情页Cloudflare验证)
   - ❌ 商品详情页被Cloudflare安全验证拦截

#### 技术要点

**关键JavaScript提取代码**:

```javascript
// 查找商品链接
const allLinks = Array.from(document.querySelectorAll('a'));
const productLinks = allLinks.filter(a => a.href && a.href.includes('/p/'));

// 提取商品信息
const products = [];
for (let el of document.querySelectorAll('div, li, article')) {
  const link = el.querySelector('a[href*="/p/"]');
  if (!link) continue;

  // 提取名称、价格、图片
  const nameEl = el.querySelector('h1, h2, h3, h4, h5, .product-name, .name, .title');
  const priceEl = el.querySelector('.price, .won, .cost, [class*="price"]');
  const img = el.querySelector('img');

  products.push({
    url: link.href,
    name: nameEl ? nameEl.textContent.trim() : '',
    price: priceEl ? priceEl.textContent.trim() : '',
    imgSrc: img ? img.src : ''
  });
}
```

#### 采集结果

- **采集数量**: 30个商品
- **数据字段**: 商品URL、名称、价格、图片链接
- **数据文件**: `products_list.json`

#### 遇到的问题与解决方案

| 问题 | 解决方案 |
|------|----------|
| 商品详情页Cloudflare验证 | 改为从列表页提取数据 |
| 点击链接打开新标签页 | 使用 select_page 切换标签 |
| 图片懒加载 | 部分图片使用base64占位 |

## 使用方法

### 方法1: 使用Skill (推荐)

```
/collect-shilladutyfree [可选: 分类URL]
```

### 方法2: 手动执行步骤

1. 导航到目标分类页
2. 执行JavaScript提取数据
3. 保存为JSON文件

## 文件说明

```
.
├── README.md                          # 本文档 - 采集经验记录
├── collect_shilladutyfree.py         # 辅助脚本
├── products_list.json                 # 采集的商品数据示例
└── .claude/
    ├── skills/
    │   └── collect-shilladutyfree.md # 可复用的Skill
    └── settings.local.json            # MCP权限配置
```

## 数据示例

```json
{
  "url": "https://m.shilladutyfree.cn/estore/kr/zh/p/5712459",
  "name": "CLE DE P SKIN A INTENSIVE N 集中护理晚霜",
  "price": "$333( 约 ¥2,281.05 )",
  "imgSrc": "https://image1.shilladutyfree.cn/files/product2/2025/08/19/...jpg"
}
```

## 后续优化方向

- [ ] 处理分页，采集更多商品
- [ ] 解决Cloudflare验证问题，采集详情页数据
- [ ] 增加数据清洗和格式化
- [ ] 添加图片下载功能
- [ ] 支持多分类采集

## 注意事项

1. 遵守网站robots.txt规则
2. 控制采集频率，避免对服务器造成压力
3. 采集的数据仅供个人学习使用
