import { places } from "../data/trip.js";
import { escape } from "./ui.js";
const routes = {
  1: ["station", "xixinan", "tangmo", "suin"],
  2: ["suin", "station", "yixian", "bishan", "xiuli", "suin"],
  A: ["suin", "xixinan", "station"],
  B: ["suin", "xixinan", "qiankou", "yansi", "suin", "station"],
};
export function routeIds(day, plan) {
  return day === "all"
    ? [...new Set([...routes[1], ...routes[2], ...routes[plan]])]
    : routes[day === 3 ? plan : day];
}
const point = (id) => places.find((p) => p.id === id);
function pathFor(ids) {
  return ids
    .map((id, i) => `${i ? "L" : "M"}${point(id).x * 10},${point(id).y * 6}`)
    .join(" ");
}
export function mapSvg(day, plan, selected) {
  const active = routeIds(day, plan);
  const keys = day === "all" ? [1, 2, plan] : [day === 3 ? plan : day];
  return `<svg viewBox="0 0 1000 600" role="group" aria-label="手绘路线示意图，非精确比例地图"><defs><filter id="paper-ink"><feTurbulence baseFrequency=".016" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="5"/></filter><linearGradient id="mountain" x2="0" y2="1"><stop stop-color="#829b90" stop-opacity=".45"/><stop offset="1" stop-color="#d8dfda" stop-opacity=".1"/></linearGradient><symbol id="house" viewBox="0 0 60 55"><path d="M10 47V22l10-8v-8h5v8l10 8v25Z" fill="#fbf7ef" stroke="#53655d"/><path d="M5 24h10v-8h6V8h6v8h6v8h9" fill="none" stroke="#354c45" stroke-width="4"/><path d="M22 47V35h8v12m-14-20h5m10 0h5" stroke="#354c45" fill="none"/><path d="M37 47V28l9-5 9 5v19Z" fill="#eee8db" stroke="#53655d"/><path d="m35 29 12-9 12 9" fill="none" stroke="#354c45" stroke-width="3"/></symbol></defs><path d="M0 220 80 100 150 155 240 40 340 180 460 60 580 190 680 80 780 165 870 30 1000 200V350H0Z" fill="url(#mountain)" filter="url(#paper-ink)"/><path d="M0 290 120 190 180 240 320 155 450 290 610 170 720 270 900 170 1000 250V400H0Z" fill="#829b90" opacity=".12"/><path d="M410 0C300 100 550 180 470 280S430 410 570 480 510 570 490 600" fill="none" stroke="#a4c1ba" stroke-width="55" opacity=".32"/><path d="M407 0C300 100 550 180 470 280S430 410 570 480 510 570 490 600" fill="none" stroke="#a4c1ba" stroke-width="2" opacity=".8"/><text x="452" y="338" fill="#6b847b" font-size="18" transform="rotate(-55 452 338)">山水之间</text>${keys.map((k, i) => `<path class="map-route route-${i}" d="${pathFor(routes[k])}" fill="none" stroke="${["#a85b47", "#47685d", "#a88750"][i]}" stroke-width="3" stroke-dasharray="7 7"/>`).join("")}${places
    .filter((p) => !p.offMap)
    .map((p) => {
      const enabled = active.includes(p.id);
      return `<g data-place="${p.id}" role="button" tabindex="0" aria-label="${escape(p.name)}${enabled ? "，当前路线" : ""}" class="map-place ${enabled ? "active" : ""} ${selected === p.id ? "selected" : ""}" transform="translate(${p.x * 10} ${p.y * 6})"><circle r="31" fill="${selected === p.id ? "#e7d7c3" : "#f5f2e9"}" opacity=".8"/><use href="#house" x="-26" y="-46" width="52" height="49"/><circle r="5" fill="${enabled ? "#a85b47" : "#8d9a91"}"/><text y="27" text-anchor="middle" font-size="19" fill="#29312f" stroke="#f5f2e9" stroke-width="5" paint-order="stroke">${p.name}</text></g>`;
    })
    .join(
      "",
    )}<text x="40" y="566" fill="#65756c" font-size="16">安徽 · 徽州 / 黟县</text></svg>`;
}
export function routeSummary(day, plan) {
  if (day === 1)
    return "黄山北至西溪南约 10 分钟 / 15—25 元；西溪南至唐模约 7 公里 / 15 分钟 / 25—30 元。";
  if (day === 2)
    return "08:05 班车至黟县约 55 分钟 / 26 元每人；碧山至秀里约 8 公里 / 15 分钟；夜间约车回约 70 分钟 / 120—150 元。";
  if (day === 3 && plan === "B")
    return "西溪南至潜口约 6 公里 / 15 分钟；潜口至岩寺约 5 公里 / 10 分钟；回民宿取行李，15:00 去黄山北。新增费用待估算。";
  if (day === 3)
    return "西溪南晨游，行李退房直接带走；10:20 出发，约 10 分钟到黄山北，11:55 返程。";
  return "近村放抵达日，远村合并一天。第二天公交进黟县、夜间预约车返回；第三天按所选 A/B 方案。";
}
