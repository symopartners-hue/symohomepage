/* ===== 회사 정보: 여기만 바꾸면 모든 페이지에 반영됩니다 ===== */
const COMPANY = {
  name:  "편해지니",
  email: "symopartners@naver.com",
  phone: "1688-6077",
};

document.querySelectorAll("[data-email]").forEach(el => el.textContent = COMPANY.email);
document.querySelectorAll("[data-phone]").forEach(el => el.textContent = COMPANY.phone);
document.querySelectorAll("[data-mailto]").forEach(el => el.href =
  `mailto:${COMPANY.email}?subject=${encodeURIComponent("[웹사이트 문의] 프로젝트 상담 요청")}`);
document.querySelectorAll("[data-tel]").forEach(el => el.href = `tel:${COMPANY.phone.replace(/[^0-9+]/g, "")}`);
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 현재 페이지 표시 (상단 메뉴 · 하단 탭바)
const PAGE = document.body.dataset.page || "home";
document.querySelectorAll(`.nav-links a[data-nav="${PAGE}"], .m-cats a[data-nav="${PAGE}"]`).forEach(a => a.classList.add("on"));
document.querySelectorAll(".tabbar a[data-tab]").forEach(a => a.classList.toggle("on", a.dataset.tab === PAGE));

// 페이지별 기본 문의 유형
const defType = document.body.dataset.type && document.getElementById(document.body.dataset.type);
if (defType) defType.checked = true;

// 문의 폼 → 네이버 메일로 바로 전송 (Web3Forms 무료 서비스)
//  · 받는 메일 주소는 web3forms.com 대시보드의 폼 설정에서 정합니다 (키는 공개용이라 여기 둬도 됨).
//  · 전송이 실패하면 방문자의 메일 앱을 여는 방식으로 자동 전환됩니다.
const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const FORM_KEY = "e1c61f67-27b8-48e9-85c4-214e00c6070a";
const form = document.getElementById("contactForm");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, msg = document.getElementById("formMsg"), btn = f.querySelector("button[type=submit]");
  const v = n => (f.elements[n]?.value || "").trim();
  if (!v("name") || !v("phone") || !v("msg")) { msg.style.color = "#ef4444"; msg.textContent = "담당자명, 연락처, 문의 내용을 입력해주세요."; return; }
  if (!document.getElementById("agree").checked) { msg.style.color = "#ef4444"; msg.textContent = "개인정보 수집 및 이용에 동의해주세요."; return; }
  const type = f.querySelector("input[name=type]:checked").value;
  const discount = document.getElementById("discount");
  const data = {
    "문의 유형": type, "담당자명": v("name"), "회사명": v("company") || "-", "연락처": v("phone"),
    "이메일": v("email") || "-", "예상 예산": v("budget"), "창업 20% 할인 희망": discount && discount.checked ? "예" : "아니오",
    "문의 내용": v("msg"), "접수 페이지": document.title,
  };
  const subject = `[홈페이지 문의] ${type} · ${v("company") || v("name")}`;
  const payload = { access_key: FORM_KEY, subject, ...data };
  if (v("email")) payload.replyto = v("email");
  btn.disabled = true; msg.style.color = ""; msg.textContent = "접수 중입니다…";
  try {
    const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    const j = await r.json();
    if (!r.ok || String(j.success) !== "true") throw new Error(j.message || "send failed");
    f.reset(); if (defType) defType.checked = true;
    msg.style.color = "#16a34a"; msg.textContent = "문의가 접수되었습니다. 10분 이내에 연락드릴게요!";
  } catch (err) {
    const body = Object.entries(data).map(([k, val]) => `${k}: ${val}`).join("\n");
    location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.style.color = ""; msg.textContent = "메일 앱이 열립니다. 내용 확인 후 전송 버튼을 눌러주세요.";
  } finally { btn.disabled = false; }
});

// 상담 버튼 → 문의 유형 자동 선택 (data-type), 할인 체크 (data-discount)
document.querySelectorAll("[data-type]").forEach(a => {
  if (a === document.body) return;
  a.addEventListener("click", () => { const r = document.getElementById(a.dataset.type); if (r) r.checked = true; });
});
document.querySelectorAll("[data-discount]").forEach(a => a.addEventListener("click", () => {
  const d = document.getElementById("discount"); if (d) d.checked = true;
}));

// 슬라이드 아래 점 표시 (폰)
document.querySelectorAll(".swipe").forEach(sw => {
  const dots = document.createElement("div"); dots.className = "dots"; sw.after(dots);
  const draw = () => {
    const items = [...sw.children].filter(c => !c.hidden);
    if (!items.length) return;
    if (dots.children.length !== items.length) dots.innerHTML = items.map(() => "<i></i>").join("");
    const mid = sw.scrollLeft + sw.clientWidth / 2;
    let cur = 0; items.forEach((c, i) => { if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(items[cur].offsetLeft + items[cur].offsetWidth / 2 - mid)) cur = i; });
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === cur));
  };
  sw.addEventListener("scroll", draw, { passive: true }); addEventListener("resize", draw);
  new MutationObserver(draw).observe(sw, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
  draw();
});

// 세그먼트 필터 (data-filter="목록 id") : 카드의 data-f에 값이 포함되면 표시
document.querySelectorAll("[data-filter]").forEach(group => {
  const list = document.getElementById(group.dataset.filter);
  group.querySelectorAll("button").forEach(b => b.addEventListener("click", () => setFilter(group, list, b.dataset.f)));
});
function setFilter(group, list, f) {
  group.querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.f === f));
  list.querySelectorAll(":scope > [data-f]").forEach(c => c.hidden = f !== "all" && !c.dataset.f.split(" ").includes(f));
  list.scrollTo({ left: 0 });
}

// 헤더 라인, 등장 애니메이션
const header = document.querySelector("header");
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// 문의 영역이 보이면 탭바 '상담' 강조
const contactSec = document.getElementById("contact");
const ctaTab = document.querySelector(".tabbar .cta");
if (contactSec && ctaTab) new IntersectionObserver(es => es.forEach(en => {
  document.querySelectorAll(".tabbar a[data-tab]").forEach(a => a.classList.toggle("on", !en.isIntersecting && a.dataset.tab === PAGE));
}), { rootMargin: "-40% 0px -40% 0px" }).observe(contactSec);

// 영상: 화면에 보이면 소리 없이 자동 재생, 벗어나면 멈춤
document.querySelectorAll("video[data-autoplay]").forEach(v => new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) v.play().catch(() => {}); else v.pause();
}), { threshold: .5 }).observe(v));


// 홈 첫 화면 휴대폰: 누를 때마다 다시 두 바퀴 돌고 착지
const heroPhone = document.querySelector(".hero-visual .phone");
if (heroPhone) heroPhone.closest(".hero-visual").addEventListener("click", () => {
  heroPhone.style.animation = "none";
  void heroPhone.offsetWidth;            // 애니메이션 처음부터 다시
  heroPhone.style.animation = "axel 1.7s cubic-bezier(.22,.75,.25,1) both";
});

// 옆으로 넘기는 카드: 화면에 처음 보이면 첫 카드가 제자리에서 한 바퀴 돌며 살짝 커졌다 돌아옴 ("넘겨보세요" 신호)
document.querySelectorAll(".swipe").forEach(sw => new IntersectionObserver((es, obs) => es.forEach(en => {
  if (!en.isIntersecting) return;
  obs.disconnect();
  if (sw.scrollWidth <= sw.clientWidth + 4) return;          // 옆으로 넘기는 상태(폰)일 때만
  const card = [...sw.children].find(c => !c.hidden);
  if (!card) return;
  setTimeout(() => { card.classList.add("spin-hint"); card.addEventListener("animationend", () => card.classList.remove("spin-hint"), { once: true }); }, 400);
}), { threshold: .6 }).observe(sw));

// ===== 앱 설치 (홈 화면에 편해지니 아이콘 추가) =====
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
(() => {
  const ua = navigator.userAgent;
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const isKakao = /KAKAOTALK/i.test(ua);
  const inApp = isKakao || /NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const KEY = "pjn-install-hide";
  let hidden = false;
  try { hidden = Date.now() < +localStorage.getItem(KEY); } catch (e) {}
  if (standalone || hidden) return;

  // 카톡 · 네이버 앱 안의 브라우저 → 크롬 · 사파리로 열기 주소
  const here = location.href.split("#")[0];
  const openOut = () => {
    if (isKakao) return "kakaotalk://web/openExternal?url=" + encodeURIComponent(here);
    if (isAndroid) return "intent://" + here.replace(/^https?:\/\//, "") + "#Intent;scheme=https;package=com.android.chrome;end";
    return null;
  };

  let deferred = null;
  const bar = document.createElement("div");
  bar.className = "app-install";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "편해지니 앱 설치");
  const show = mode => {   // mode: "prompt" | "ios" | "inapp"
    const out = mode === "inapp" ? openOut() : null;
    const sub = mode === "ios" ? '아래 <i class="ai-share"></i> 공유 → ‘홈 화면에 추가’'
      : mode === "inapp" ? (out ? (isIOS ? "사파리에서 열면 설치할 수 있어요" : isKakao ? "인터넷 앱(크롬)에서 열면 설치돼요" : "크롬에서 열면 설치할 수 있어요")
                                : "오른쪽 위 ··· 메뉴 → ‘Safari로 열기’")
      : "홈 화면에서 바로 상담하세요";
    const btn = mode === "prompt" ? '<button type="button" class="ai-go">설치</button>'
      : out ? `<a class="ai-go" href="${out}">${isIOS ? "사파리로 열기" : isKakao ? "브라우저로 열기" : "크롬으로 열기"}</a>` : "";
    bar.innerHTML = `<img src="/images/icon-192.png?v=2" alt="" width="44" height="44">
      <div class="ai-txt"><b>편해지니 앱 설치</b><small>${sub}</small></div>${btn}
      <button type="button" class="ai-x" aria-label="닫기">✕</button>`;
    document.body.appendChild(bar);
    requestAnimationFrame(() => bar.classList.add("on"));
    bar.querySelector(".ai-x").onclick = () => {
      bar.classList.remove("on");
      try { localStorage.setItem(KEY, Date.now() + 7 * 864e5); } catch (e) {}   // 닫으면 7일간 안 보임
    };
    const go = bar.querySelector("button.ai-go");
    if (go) go.onclick = async () => {
      if (!deferred) return;
      deferred.prompt();
      await deferred.userChoice.catch(() => {});
      deferred = null; bar.classList.remove("on");
    };
  };
  if (inApp) { if (isIOS || isAndroid) setTimeout(() => show("inapp"), 3000); return; }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; setTimeout(() => show("prompt"), 2500); });
  addEventListener("appinstalled", () => bar.classList.remove("on"));
  if (isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)) setTimeout(() => show("ios"), 3500);
})();
