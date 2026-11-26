export const escape = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const money = (n) =>
  n === null
    ? "待估算"
    : `¥${Number(n).toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;
export const button = (text, attrs = "", className = "button") =>
  `<button class="${className}" ${attrs}>${text}</button>`;
export function art(scene, extra = "") {
  const village = ["xixinan", "tangmo", "bishan", "xiuli"].includes(scene);
  const index = (
    village
      ? ["xixinan", "tangmo", "bishan", "xiuli"]
      : ["night", "food", "train", "stay", "end", "fish"]
  ).indexOf(scene);
  const columns = village ? 2 : 3,
    width = village ? 768 : 512,
    height = 512;
  const x = (index % columns) * width,
    y = Math.floor(index / columns) * height;
  const title =
    {
      xixinan: "西溪南冬日枫杨林",
      tangmo: "唐模水街",
      bishan: "碧山祠堂书店",
      xiuli: "秀里蓝调夜色",
      night: "徽州鳌鱼灯夜游",
      food: "徽州美食",
      train: "高铁穿过冬山",
      stay: "古宅民宿茶席",
      end: "远山与归途",
      fish: "夜色中的鳌鱼灯",
    }[scene] || scene;
  return `<div class="art art-${scene} ${extra}" role="img" aria-label="${title}水彩氛围示意"><svg viewBox="${x} ${y} ${width} ${height}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="./public/illustrations/${village ? "villages" : "scenes"}.webp" width="1536" height="1024"/></svg></div>`;
}
export const link = (label, url) =>
  `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
export const mapLink = (name) =>
  `https://uri.amap.com/search?keyword=${encodeURIComponent(name)}&city=${encodeURIComponent(name.includes("北京") ? "北京" : "黄山")}&view=map&src=huizhou-journey&callnative=0`;
export const heading = (en, title, sub = "") =>
  `<div class="section-heading"><p class="eyebrow">${en}</p><h2>${title}</h2>${sub ? `<p class="muted">${sub}</p>` : ""}</div>`;
export function toast(message) {
  const t = document.querySelector("#toast");
  t.textContent = message;
  t.classList.add("visible");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("visible"), 4200);
}
export function modal(title, body) {
  const dialog = document.querySelector("#detail-dialog");
  dialog.querySelector(".dialog-title").textContent = title;
  dialog.querySelector(".dialog-body").innerHTML = body;
  if (!dialog.open) dialog.showModal();
}
export const sourceNote =
  '<p class="source-note">资料整理于 2026-11-23 · 原稿历史参考，2027 元旦尚待核实。</p>';
export const planSwitch = (plan) =>
  `<div class="plan-switch" role="group" aria-label="第三日返程方案">${["A", "B"].map((p) => `<button data-plan="${p}" aria-pressed="${plan === p}"><b>${p}</b> ${p === "A" ? "从容返程" : "多留半日"}</button>`).join("")}</div>`;
