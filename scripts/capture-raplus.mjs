import puppeteer from "puppeteer-core";

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--window-size=1440,810", "--hide-scrollbars"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 810, deviceScaleFactor: 1 });
await page.goto("https://raplus.co.kr/", { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((resolve) => setTimeout(resolve, 1500));
const overlays = await page.evaluate(() => {
  const hide = (el) => el.style.setProperty("display", "none", "important");
  const found = [];
  document.querySelectorAll("body *").forEach((el) => {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) return;
    const positioned = style.position === "fixed" || style.position === "sticky";
    const text = (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (!positioned && style.zIndex === "auto") return;
    if (positioned || Number(style.zIndex) > 10) {
      found.push({
        tag: el.tagName,
        pos: style.position,
        z: style.zIndex,
        top: Math.round(rect.top),
        h: Math.round(rect.height),
        w: Math.round(rect.width),
        text,
      });
    }
    const notice =
      text.includes("호텔 예약접수실") ||
      text.includes("하루동안 보지 않기") ||
      text.includes("개발한 회사") ||
      text.includes("보러가기");
    const backdrop =
      positioned && rect.width > window.innerWidth * 0.7 && rect.height > window.innerHeight * 0.45;
    const banner = positioned && notice && rect.height < 280;
    if (backdrop || banner || (el.getAttribute("role") === "dialog" && notice)) hide(el);
  });
  const banner = [...document.querySelectorAll("body *")].find((el) => {
    const text = (el.innerText || "").replace(/\s+/g, " ");
    return text.includes("개발한 회사") && el.getBoundingClientRect().height < 220;
  });
  if (banner) hide(banner);
  document.body.style.overflow = "hidden";
  const rect = banner?.getBoundingClientRect();
  return {
    overlays: found.slice(0, 12),
    banner: banner
      ? {
          tag: banner.tagName,
          className: banner.className,
          pos: getComputedStyle(banner).position,
          top: Math.round(rect.top),
          h: Math.round(rect.height),
        }
      : null,
  };
});
console.log(JSON.stringify(overlays, null, 2));
const bottom = await page.evaluate(() => {
  const nodes = [...document.querySelectorAll("body *")]
    .map((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < 640 || rect.height < 16 || rect.height > 220 || rect.width < 300) return null;
      return {
        tag: el.tagName,
        className: String(el.className).slice(0, 100),
        top: Math.round(rect.top),
        h: Math.round(rect.height),
        text: (el.innerText || "").replace(/\s+/g, " ").slice(0, 80),
      };
    })
    .filter(Boolean)
    .slice(0, 15);
  return {
    nodes,
    iframes: [...document.querySelectorAll("iframe")].map((frame) => frame.src),
    hasText: document.body.innerText.includes("개발한"),
  };
});
console.log(JSON.stringify(bottom, null, 2));
await page.screenshot({ path: "public/thumbnails/raplus.png", type: "png" });
await browser.close();
console.log("done");
