# FindHaul Marketplace Tools (Manifest V3)

A lightweight, zero-tracking Chrome-compatible browser extension and link-cleaning utility for **Weidian**, **Taobao**, **Tmall**, and **1688** item URLs.

- **Web tools:** [Marketplace Link Cleaner](https://findhaul.com/marketplace-link-cleaner) · [15-Agent Weidian Converter](https://findhaul.com/link-converter) · [Volumetric Shipping Calculator](https://findhaul.com/shipping-calculator)
- **Download / Overview:** [findhaul.com/browser-extension](https://findhaul.com/browser-extension)

## Features
- Strips mobile sharing noise and query parameters into clean canonical URLs:
  - `https://weidian.com/item.html?itemID=<id>`
  - `https://item.taobao.com/item.htm?id=<id>`
  - `https://detail.tmall.com/item.htm?id=<id>`
  - `https://detail.1688.com/offer/<id>.html`
- Generates **15 neutral, no-referral agent URLs** for Weidian items (KakoBuy, Superbuy, Oopbuy, Litbuy, CSSBuy, Sugargoo, GTBuy, FishGoo, CNShopper, HooBuy, USFans, Joyagoo, LoveGoBuy, HipoBuy, ItaoBuy).
- Generates **5 conservative full-URL links** for Taobao, Tmall, and 1688 items.
- **One-click Copy all** for clean spreadsheet or haul-note logging.
- **Privacy-first:** uses only `activeTab` when the popup is opened. Zero analytics, zero remote scripts, zero referral codes.

## Local Installation (Chrome / Edge / Brave)
1. Clone this repository or download the latest release ZIP.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the project folder.
4. Open a Weidian, Taobao, Tmall, or 1688 item page and click the extension icon.

## Scope & Limitations
This tool performs local URL structure parsing only. A generated agent link does **not** confirm stock availability, current pricing, or destination/category acceptance by any agent. Always verify the original listing and agent checkout terms directly.

## License
MIT
