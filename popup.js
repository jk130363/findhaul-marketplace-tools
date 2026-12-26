const input = document.querySelector("#source");
const result = document.querySelector("#result");
const notice = document.querySelector("#notice");
const idOutput = document.querySelector("#item-id");
const itemLabel = document.querySelector("#item-label");
const linksOutput = document.querySelector("#links");
let currentItem = null;
let currentLinks = [];

function inspectItem(value) {
  const trimmed = String(value || "").trim();
  if (/^\d{5,20}$/.test(trimmed)) return { marketplace: "weidian", itemId: trimmed, source: `https://weidian.com/item.html?itemID=${trimmed}` };
  let decoded = trimmed;
  for (let pass = 0; pass < 3; pass += 1) {
    try { const next = decodeURIComponent(decoded); if (next === decoded) break; decoded = next; } catch { break; }
  }
  const rules = [
    ["weidian", /weidian\.com\/item\.html[^\s#]*[?&]itemid=(\d{5,20})/i, (id) => `https://weidian.com/item.html?itemID=${id}`],
    ["taobao", /(?:item\.)?taobao\.com\/item\.htm[^\s#]*[?&]id=(\d{5,20})/i, (id) => `https://item.taobao.com/item.htm?id=${id}`],
    ["tmall", /(?:detail\.)?tmall\.com\/item\.htm[^\s#]*[?&]id=(\d{5,20})/i, (id) => `https://detail.tmall.com/item.htm?id=${id}`],
    ["1688", /1688\.com\/offer\/(\d{5,20})\.html/i, (id) => `https://detail.1688.com/offer/${id}.html`],
  ];
  for (const [marketplace, pattern, canonical] of rules) {
    const match = decoded.match(pattern);
    if (match) return { marketplace, itemId: match[1], source: canonical(match[1]) };
  }
  return null;
}

function buildLinks(itemId) {
  const source = `https://weidian.com/item.html?itemID=${itemId}`;
  const encoded = encodeURIComponent(source);
  return [
    ["KakoBuy", `https://kakobuy.com/item/details?url=${encoded}`],
    ["Superbuy", `https://www.superbuy.com/en/page/buy/?nTag=Home-search&from=search-input&url=${encoded}`],
    ["Oopbuy", `https://oopbuy.com/product/weidian/${itemId}`],
    ["Litbuy", `https://litbuy.com/product/weidian/${itemId}`],
    ["CSSBuy", `https://www.cssbuy.com/item-micro-${itemId}.html`],
    ["Sugargoo", `https://www.sugargoo.com/products?productLink=${encoded}`],
    ["GTBuy", `https://www.gtbuy.com/product/2/${itemId}`],
    ["FishGoo", `https://www.fishgoo.com/#/product?productLink=${encoded}`],
    ["CNShopper", `https://cnshopper.com/goods/detail?keyword=${itemId}&platform=weidian`],
    ["HooBuy", `https://hoobuy.com/product/2/${itemId}`],
    ["USFans", `https://usfans.com/product/3/${itemId}`],
    ["Joyagoo", `https://joyagoo.com/product?id=${itemId}&platform=WEIDIAN`],
    ["LoveGoBuy", `https://www.lovegobuy.com/product?id=${itemId}&shop_type=weidian`],
    ["HipoBuy", `https://hipobuy.com/product/weidian/${itemId}`],
    ["ItaoBuy", `https://www.itaobuy.com/product-detail?url=${encoded}`],
  ];
}

function buildGenericLinks(source) {
  const encoded = encodeURIComponent(source);
  return [
    ["KakoBuy", `https://kakobuy.com/item/details?url=${encoded}`],
    ["Superbuy", `https://www.superbuy.com/en/page/buy/?nTag=Home-search&from=search-input&url=${encoded}`],
    ["Sugargoo", `https://www.sugargoo.com/products?productLink=${encoded}`],
    ["FishGoo", `https://www.fishgoo.com/#/product?productLink=${encoded}`],
    ["ItaoBuy", `https://www.itaobuy.com/product-detail?url=${encoded}`],
  ];
}

function convert() {
  const item = inspectItem(input.value);
  if (!item) {
    result.hidden = true;
    notice.textContent = "No supported direct item URL was found. Open short links first, then paste the final marketplace URL.";
    return;
  }
  currentItem = item;
  currentLinks = item.marketplace === "weidian" ? buildLinks(item.itemId) : buildGenericLinks(item.source);
  itemLabel.textContent = `${item.marketplace.toUpperCase()} ITEM ID`;
  idOutput.textContent = item.itemId;
  linksOutput.replaceChildren(...currentLinks.map(([name, url]) => {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = name;
    return link;
  }));
  result.hidden = false;
  notice.textContent = `${currentLinks.length} neutral links generated locally. A generated URL does not prove current agent support.`;
}

document.querySelector("#convert").addEventListener("click", convert);
input.addEventListener("keydown", (event) => { if (event.key === "Enter") convert(); });
document.querySelector("#copy-all").addEventListener("click", async () => {
  await navigator.clipboard.writeText([[currentItem.marketplace, currentItem.source], ...currentLinks].map(([name, url]) => `${name} — ${url}`).join("\n"));
  notice.textContent = `Copied the clean ${currentItem.marketplace} URL and ${currentLinks.length} neutral agent links.`;
});
document.querySelector("#search").addEventListener("click", () => chrome.tabs.create({ url: "https://findhaul.com/products" }));
document.querySelector("#open-site").addEventListener("click", () => chrome.tabs.create({ url: currentItem.marketplace === "weidian" ? `https://findhaul.com/link-converter?input=${encodeURIComponent(currentItem.itemId)}` : `https://findhaul.com/marketplace-link-cleaner?input=${encodeURIComponent(currentItem.source)}` }));

chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  const item = inspectItem(tab?.url || "");
  if (item) { input.value = item.source; convert(); }
});
