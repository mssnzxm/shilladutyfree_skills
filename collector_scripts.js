/**
 * 新罗免税店商品采集 - JavaScript脚本集合
 * ==========================================
 *
 * 在浏览器控制台或通过MCP evaluate_script执行这些脚本
 */

/**
 * 脚本1: 提取商品列表数据
 * 执行位置: 商品列表页
 */
function extractProductList() {
  const products = [];

  // 查找可能包含商品信息的容器
  const allElements = document.querySelectorAll('div, li, article');

  for (let el of allElements) {
    // 查找包含商品链接的元素
    const link = el.querySelector('a[href*="/p/"]');
    if (!link) continue;

    const url = link.href;

    // 查找商品名称
    const nameEl = el.querySelector('h1, h2, h3, h4, h5, .product-name, .name, .title');
    let name = nameEl ? nameEl.textContent.trim() : '';

    // 如果没有找到，尝试获取链接附近的文本
    if (!name) {
      const texts = Array.from(el.childNodes)
        .filter(n => n.nodeType === 3)
        .map(n => n.textContent.trim())
        .filter(t => t.length > 2);
      if (texts.length > 0) name = texts[0];
    }

    // 查找价格
    const priceEl = el.querySelector('.price, .won, .cost, [class*="price"]');
    let price = priceEl ? priceEl.textContent.trim() : '';

    // 查找图片
    const img = el.querySelector('img');
    let imgSrc = img ? img.src : '';

    if (url && (name || price || imgSrc)) {
      products.push({
        url: url,
        name: name.substring(0, 100),
        price: price,
        imgSrc: imgSrc
      });
    }
  }

  // 去重
  const unique = [];
  const seen = new Set();
  products.forEach(p => {
    if (!seen.has(p.url)) {
      seen.add(p.url);
      unique.push(p);
    }
  });

  return {
    source: window.location.href,
    collected_at: new Date().toISOString(),
    total_products: unique.length,
    products: unique
  };
}

/**
 * 脚本2: 获取所有商品URL列表
 * 执行位置: 商品列表页
 */
function getProductUrls() {
  const allLinks = Array.from(document.querySelectorAll('a'));
  const productLinks = allLinks.filter(a => a.href && a.href.includes('/p/'));

  const unique = [];
  const seen = new Set();
  productLinks.forEach(link => {
    if (!seen.has(link.href)) {
      seen.add(link.href);
      unique.push(link.href);
    }
  });

  return {
    count: unique.length,
    urls: unique
  };
}

/**
 * 脚本3: 点击第一个商品链接(在新标签页打开)
 * 执行位置: 商品列表页
 */
function clickFirstProduct() {
  const allLinks = Array.from(document.querySelectorAll('a'));
  const productLinks = allLinks.filter(a => a.href && a.href.includes('/p/'));

  const seen = new Set();
  let firstLink = null;
  for (let link of productLinks) {
    if (!seen.has(link.href)) {
      seen.add(link.href);
      firstLink = link;
      break;
    }
  }

  if (firstLink) {
    firstLink.click();
    return { status: 'clicked', href: firstLink.href };
  }
  return { status: 'not_found' };
}

/**
 * 脚本4: 通过Cloudflare验证(尝试点击)
 * 执行位置: Cloudflare验证页
 */
function bypassCloudflare() {
  // 尝试点击input按钮
  const inputs = document.querySelectorAll('input');
  for (let input of inputs) {
    if (input.value && input.value.includes('确认')) {
      input.click();
      return { status: 'clicked_input', value: input.value };
    }
  }

  // 尝试点击button
  const button = document.querySelector('button');
  if (button) {
    button.click();
    return { status: 'clicked_button', buttonText: button.textContent };
  }

  return { status: 'no_button_found' };
}

// 导出主要函数供使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    extractProductList,
    getProductUrls,
    clickFirstProduct,
    bypassCloudflare
  };
}

console.log('✅ 新罗免税店采集脚本已加载');
console.log('使用方法:');
console.log('  extractProductList()  - 提取商品列表');
console.log('  getProductUrls()      - 获取所有商品URL');
console.log('  clickFirstProduct()   - 点击第一个商品');
console.log('  bypassCloudflare()    - 尝试通过验证');
