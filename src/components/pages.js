import {
  reference,
  dayMeta,
  trip,
  places,
  dishes,
  planRows,
  placeFor,
  mealRestaurants,
  budgetRows,
  conflicts,
} from "../data/trip.js";
import {
  escape as e,
  art,
  heading,
  planSwitch,
  sourceNote,
  money,
  link,
  mapLink,
} from "./ui.js";
import { mapSvg, routeSummary } from "./map.js";
export function shell(state) {
  return `
 <header class="topbar"><a class="brand" href="#home"><span class="brand-mark">徽</span><span>烟雨入徽州<small>A WINTER JOURNEY</small></span></a><nav class="desktop-nav" aria-label="主导航"><a href="#journey">行旅 <small>三日行程</small></a><a href="#map">寻踪 <small>路线地图</small></a><a href="#villages">古村志</a><a href="#food">徽州食集</a><a href="#stay">旅居</a><a href="#packing">行囊</a><a href="#memories">拾忆</a></nav><button class="quiet-toggle" data-quiet aria-pressed="${state.quiet}"><span class="quiet-icon">◌</span> 静谧模式</button></header>
 <main><section id="home" class="hero"><div class="hero-mountains" aria-hidden="true"></div><div class="hero-painting" role="img" aria-label="冬日徽州山水水彩氛围示意"></div><div class="hero-fog fog-back" aria-hidden="true"></div><div class="hero-fog fog-front" aria-hidden="true"></div><div class="hero-water" aria-hidden="true"></div><div class="rain-layer" aria-hidden="true">${Array.from({ length: 20 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div><div class="hero-content"><p class="eyebrow">HUIZHOU · A WINTER JOURNEY</p><div class="hero-title"><h1>烟雨入徽州</h1><span class="seal">三日<br>人间</span></div><p class="hero-subtitle">山水之间，三日人间。</p><div class="hero-date">2027.01.01 <span>—</span> 01.03</div><p class="hero-places">西溪南 · 唐模 · 碧山 · 秀里</p><a class="button primary" href="#journey">展开这卷山水 <span class="button-dot">◦</span></a></div><p class="vertical-caption">去有山有水的地方，过一个不匆忙的新年。</p><div class="hero-bottom"><div><span class="tiny-label">两人 · 三日 · 四座古村</span><p id="countdown" aria-live="off"></p></div><span class="hero-scroll">沿着溪水，慢慢往下读 <span>⌄</span></span><button class="text-button" data-rain aria-pressed="${state.rain}">细雨 ${state.rain ? "开" : "关"}</button></div><span class="art-caption">原创 AI 水彩 · 氛围示意，非实景与天气预报</span></section>
 <section class="prologue section-wrap"><div class="prologue-copy"><p class="eyebrow">A LITTLE ESCAPE, TOGETHER</p><h2>把新年的头三天，<br>交给山水与灯火。</h2><p>我们将沿着溪水、古巷与灯火，度过三日人间。<br>不必赶路，留一点时间给晨雾，给一本书，<br>也给热汤升起的那一小团白气。</p><a href="#memories" class="underlined">留一页，等我们的故事</a></div><div class="overview-list">${dayMeta.map((d) => `<a href="#journey" data-select-day="${d.day}"><span class="overview-date">01.0${d.day}<small>DAY ${d.day}</small></span><span><b>${d.title}</b><small>${d.places}</small></span><span class="overview-note">${d.day === 1 ? "18:18 唐模鱼灯" : d.day === 2 ? "祠堂书局 · 秀里夜游" : "晨雾 · 两种归途"}</span></a>`).join("")}<div class="prep-mini"><span>出发前的准备</span><progress id="home-progress" max="100" value="0"></progress><a href="#packing" id="home-progress-text"></a></div></div></section>
 <section id="journey" class="section-wrap journey-section">${heading("THE THREE-DAY SCROLL", "行旅 · 三日旅行手卷", "清晨薄雾，午后书页，入夜鱼灯。每一程都留有余白。")}<div id="journey-content"></div></section>
 <section class="night-section" id="lanterns"><div class="night-picture">${art("night")}<div class="lantern-sway" aria-hidden="true"><svg viewBox="0 0 190 100"><path d="M145 47q-30-45-87-18L20 9l8 35-19 28 42-4q45 40 98-7l30 12-9-25 10-23Z" fill="#c87c4d" stroke="#eed0a0" stroke-width="2"/><path d="m60 30 10 39m15-47 7 48m16-45 7 40m-51-18h76" stroke="#e6b378" fill="none"/><circle cx="140" cy="43" r="4" fill="#192a33"/></svg></div></div><div class="night-copy"><p class="eyebrow">WHEN THE VILLAGE LIGHTS UP</p><h2>循一盏鱼灯，<br>游进徽州的夜。</h2><p>白日看山水，入夜看人间。<br>让一尾暖橘色的鳌鱼，领我们走过水街。</p><div class="night-times"><button data-night="1"><b>唐模</b><span>01.01 · 18:18</span><small>满池娇 · 独占鳌头</small></button><button data-night="2"><b>秀里</b><span>01.02 · 18:00—19:30</span><small>鳌鱼灯 · 火壶等节目待确认</small></button></div><p class="night-warning">演出与票种待核实。秀里 19:35 回程车必须提前约好；若约不到车，应在 17:00 前离开。</p></div></section>
 <section id="map" class="section-wrap map-section">${heading("FOLLOW THE WATER", "山水寻踪 · 交互路线地图", "点一座村落，看看接下来要走的路。")}<div id="map-content"></div></section>
 <section id="villages" class="village-section section-wrap">${heading("FOUR VILLAGES, FOUR STORIES", "古村志 · 各有各的好", "一座村落一种性格，一段小路一种心情。")}<div class="village-grid">${[
   "xixinan",
   "tangmo",
   "bishan",
   "xiuli",
 ]
   .map((id, i) => {
     const v = reference.villages.find((v) => v.id === id);
     return `<button class="village-card village-${id}" data-village="${id}">${art(id)}<span class="village-caption"><span><small>${["WATER & WINTER WOODS", "A STREAM & LANTERNS", "BOOKS & COUNTRY LIFE", "GABLES & BLUE HOUR"][i]}</small><b>${["西溪南", "唐模", "碧山", "秀里"][i]}</b></span><span>${["溪水与冬林", "水街与园林", "祠堂里的书店", "被灯火点亮的徽宅"][i]}<small>展开村落手册</small></span></span></button>`;
   })
   .join(
     "",
   )}</div><p class="source-note">插画均为氛围示意，非真实景点照片；门票、开放时间与店铺营业以实际公告为准。</p></section>
 <section id="food" class="food-section section-wrap">${heading("A TASTE OF HUIZHOU", "徽州食集 · 暖胃也暖心", "一荤一素一汤，再添一份小吃。两个人，刚刚好。")}<div class="food-intro">${art("food")}<div><span class="eyebrow">OUR LITTLE MENU</span><h3>山野的味道，<br>藏在一口热气里。</h3><p>臭鳜鱼先问价，毛豆腐点小份；一品锅若太大，就留给下次。原稿人均 60—100 元为一般区间，并非店家报价。</p><button class="underlined" data-wishlist>我的美食心愿单</button></div></div><div id="dish-list"></div><div class="restaurant-heading"><h3>跟着行程，找一张饭桌</h3><p class="source-note">历史点评和样本量原样保留，不代表实时评分。冬季与元旦营业请提前确认。</p></div><form id="food-filters" class="filter-row"><label>日期<select name="day"><option value="all">全部日期</option>${[1, 2, 3].map((d) => `<option value="${d}">第 ${d} 天</option>`).join("")}</select></label><label>村落<select name="village"><option value="all">全部区域</option>${[
   ["xixinan", "西溪南"],
   ["tangmo", "唐模"],
   ["bishan", "碧山"],
   ["xiuli", "秀里"],
   ["yansi", "岩寺"],
 ]
   .map(([v, n]) => `<option value="${v}">${n}</option>`)
   .join(
     "",
   )}</select></label><label>时段<select name="meal"><option value="all">全部时段</option>${["早餐", "午餐", "晚餐", "小吃", "咖啡"].map((x) => `<option>${x}</option>`).join("")}</select></label><label>类型<select name="kind"><option value="all">全部类型</option>${["正餐", "轻食", "小吃", "备选"].map((x) => `<option>${x}</option>`).join("")}</select></label></form><div id="restaurant-list"></div></section>
 <section id="stay" class="stay-section section-wrap">${heading("A PLACE TO REST", "旅居 · 暂住山水间", "北京到徽州，五小时的距离，换一种生活的速度。")}<div class="stay-grid">${art("stay")}<div class="stay-copy"><p class="eyebrow">TWO NIGHTS IN XIXINAN</p><h3>素隐 SuIn<small>黄山素隐设计师原宿 · 西溪南古村落店</small></h3><span class="status-confirmed">原稿标注 · 已预订</span><p>西溪南村祠堂前 3 号。步行到枫杨林约 5—8 分钟，车到村口后可能需步行 3—5 分钟石板路。</p><p>两晚按 ¥2000 估算，实际以订单为准。中午先寄存行李；正式入住 14:00 / 15:00 有冲突，待确认。</p><button class="underlined" data-stay-details>入住、早餐、晚归与寄存细节</button></div></div><div id="transport-content"></div></section>
 <section id="packing" class="packing-section section-wrap">${heading("BEFORE WE SET OFF", "行囊 · 带上期待，安心出发", "一张清单，一份预算。把琐碎准备好，路上只管慢慢走。")}<div class="packing-grid"><div><div class="tool-title"><h3>出发前，逐一打点</h3><button class="text-button" data-reset-checks>恢复清单</button></div><div id="checklist-content"></div><form id="add-check" class="inline-form"><label class="sr-only" for="custom-check">新增准备事项</label><input id="custom-check" name="label" required maxlength="200" placeholder="还有什么想带上的？"><button class="button" type="submit">添一项</button></form></div><div id="budget-content"></div></div><div class="emergency-strip"><div><span class="eyebrow">A LITTLE PLAN B</span><h3>雨雪、停演、约不到车？</h3><p>临时改变也有余地，安全与回程始终优先。</p></div><button class="button" data-emergency>查看应急预案</button><button class="text-button" data-library="6">冬季穿衣与安全手册</button></div></section>
 <section id="memories" class="memories-section section-wrap">${heading("THE DAYS WE KEEP", "拾忆 · 把故事带回来", "这里暂时空着，等我们把故事带回来。")}<div class="memory-toolbar"><div class="tabs memory-days" role="group" aria-label="纪念册日期">${[1, 2, 3].map((d) => `<button data-memory-day="${d}" aria-pressed="${d === 1}">01.0${d} · ${dayMeta[d - 1].title}</button>`).join("")}</div><div><button class="text-button" data-export>导出备份</button><label class="text-button file-label">导入备份<input type="file" id="import-backup" accept="application/json,.json" hidden></label></div></div><p class="privacy-note">照片、日记与设置只保存在当前设备和浏览器，不上传、不自动同步。请定期导出备份。</p><div id="journal-form"></div><div id="journal-entries" class="journal-entries"></div></section>
 <section class="epilogue">${art("end")}<div><p class="eyebrow">UNTIL OUR NEXT JOURNEY</p><h2>山水不散，来日再见。</h2><p>2027 年的第一段故事，我们一起写。</p><a class="underlined" href="#home">回到画卷开头</a></div></section>
 </main><footer class="footer"><a class="brand" href="#home">烟雨入徽州<small>山水之间，三日人间。</small></a><div><button class="text-button" data-sources>资料来源与核验说明</button><button class="text-button" data-conflicts>原稿差异与待确认事项</button><button class="text-button" data-reference>完整攻略资料库</button><p>2027.01.01 — 01.03 · 双人旅行手记<br>原稿整理 2026.11.23 · 所有价格与活动为历史参考。</p></div></footer><nav class="mobile-nav" aria-label="手机快捷导航"><a href="#home"><span>⌂</span>首页</a><a href="#journey"><span>≋</span>行程</a><a href="#map"><span>⌘</span>地图</a><a href="#packing"><span>▢</span>行囊</a><a href="#memories"><span>▧</span>拾忆</a></nav>`;
}

export function renderJourney(state) {
  const day = state.day,
    meta = dayMeta[day - 1],
    rows = planRows(day, state.plan);
  return `<div class="journey-controls"><div class="tabs" role="group" aria-label="旅行日期">${dayMeta.map((d) => `<button data-day="${d.day}" aria-pressed="${day === d.day}"><small>01.0${d.day}</small>第${["一", "二", "三"][d.day - 1]}卷 · ${d.title}</button>`).join("")}</div><button class="text-button" data-density aria-pressed="${state.detailed}">${state.detailed ? "切换简览" : "展开详细攻略"}</button></div><div class="day-layout"><aside class="day-art">${art(meta.art)}<div class="day-art-caption"><p>第${["一", "二", "三"][day - 1]}卷</p><h3>${meta.title}</h3><span>${meta.theme}</span></div><span class="art-caption">水彩氛围示意</span></aside><div class="day-body"><div class="day-title-row"><div><p class="eyebrow">JANUARY 0${day}, 2027</p><h3>${meta.subtitle}</h3></div><span class="status">暂定安排</span></div>${day === 3 ? `${planSwitch(state.plan)}<p class="plan-description">${state.plan === "A" ? "A 暂定推荐：11:55 出发，17:37 到北京南。退房后直接带行李去车站。" : "B：17:57 出发，23:35 到北京南。加潜口与岩寺，先寄存再取行李；到京接驳待安排。"}</p><p class="inline-warning">早餐 A 08:50 / B 09:00；原稿另有 07:00、07:20 口径，须前晚确认。</p>` : day === 2 ? '<p class="inline-warning">重要：19:35 秀里回程车提前约好；秀里农庄正餐须 17:00 前，17:40 仅按简餐安排。</p>' : '<p class="inline-warning">唐模需预约；17:30 可能换夜场票，18:18 巡游是否照常待确认。</p>'}<div class="timeline ${state.detailed ? "detailed" : ""}">${rows
    .map(([time, desc], i) => {
      const pid = placeFor(day, time, desc),
        rs = mealRestaurants(day, time, state.plan);
      const first = desc.split(/[。；]/)[0];
      return `<details class="timeline-item ${/18:18|18:00/.test(time) ? "night-node" : ""}" id="node-${day}-${i}" ${state.detailed ? "open" : ""}><summary><time>${time}</time><span><b>${e(first.length > 58 ? first.slice(0, 58) + "…" : first)}</b><small>${rs.length ? `${rs.length} 组餐饮备选 · ` : ""}${/鱼灯|巡游/.test(desc) ? "夜游 · " : /餐|咖啡/.test(desc) ? "美食与休息 · " : ""}${places.find((p) => p.id === pid)?.name || ""}</small></span><span class="expand-sign">+</span></summary><div class="timeline-detail"><p>${e(desc)}</p>${rs.length ? `<div class="meal-inline">${rs.map((r) => `<button data-restaurant="${r.id}"><b>${e(r.name)}</b><span>${e(r.description)}</span></button>`).join("")}</div>` : ""}<div class="detail-actions"><button class="underlined" data-focus-place="${pid}">在手绘地图查看</button>${link("真实地图搜索", mapLink(places.find((p) => p.id === pid)?.query || "黄山市"))}</div>${sourceNote}</div></details>`;
    })
    .join(
      "",
    )}</div><p class="source-note">Day ${day} 原稿完整时间线 · 点击节点展开路线、餐饮与地图入口。${day === 1 ? "概览约 20:00 回，详细行程为 19:35 到民宿，页面采用后者。" : ""}</p></div></div>`;
}

export function renderMap(state, day = "all", selected = "xixinan") {
  const p = places.find((p) => p.id === selected) || places[1];
  return `<div class="map-controls"><div class="tabs" role="group" aria-label="地图日期筛选">${[
    ["all", "全程"],
    [1, "第一天"],
    [2, "第二天"],
    [3, "第三天"],
  ]
    .map(
      ([d, n]) =>
        `<button data-map-day="${d}" aria-pressed="${day === d}">${n}</button>`,
    )
    .join(
      "",
    )}</div>${planSwitch(state.plan)}</div><div class="map-layout"><div class="map-canvas">${mapSvg(day, state.plan, selected)}<p class="map-disclaimer">手绘路线示意图，非精确比例地图</p></div><aside class="map-place-detail"><p class="eyebrow">A STOP ALONG THE WAY</p><h3>${p.name}</h3><p>${p.description}</p><p class="route-summary">${routeSummary(day, state.plan)}</p><div class="stack-actions">${link("在高德地图搜索", mapLink(p.query))}<button class="underlined" data-place-itinerary="${p.id}">查看相关行程</button></div><span class="source-note">距离、时长与费用均为原稿参考估算。</span></aside></div>`;
}

export function renderDishes(state) {
  return `<div class="dish-grid">${dishes.map((d) => `<article class="dish-card"><p class="eyebrow">${d.en}</p><h3>${d.name}</h3><p>${d.description}</p><small>${d.where}</small><div class="dish-actions"><button class="text-button" data-favorite="${d.id}" aria-pressed="${state.favorites.includes(d.id)}">${state.favorites.includes(d.id) ? "已盖想吃印" : "盖个想吃印"}</button><button class="text-button" data-tasted="${d.id}" aria-pressed="${state.tasted.includes(d.id)}">${state.tasted.includes(d.id) ? "已尝过 ✓" : "标记尝过"}</button></div></article>`).join("")}</div>`;
}
export function renderRestaurants(state, filters = {}) {
  const list = reference.restaurants.filter(
    (r) =>
      (!r.plan || r.plan === state.plan) &&
      (filters.day === "all" || !filters.day || r.day === +filters.day) &&
      (filters.village === "all" ||
        !filters.village ||
        r.village === filters.village) &&
      (filters.meal === "all" ||
        !filters.meal ||
        r.meal === filters.meal ||
        (filters.meal === "咖啡" && /咖啡/.test(r.name)) ||
        (filters.meal === "小吃" && r.kind === "小吃")) &&
      (filters.kind === "all" || !filters.kind || r.kind === filters.kind),
  );
  return `<p class="source-note">${list.length} 组餐饮备选 · 当前返程 ${state.plan} ${state.plan === "A" ? "（切换 B 可查看岩寺午餐）" : ""}</p><div class="restaurant-list">${list.map((r) => `<article class="restaurant-row"><span class="restaurant-date">D${r.day}<small>${r.time}</small></span><div><button class="restaurant-name" data-restaurant="${r.id}">${e(r.name)}</button><p>${e(r.description)}</p><small>${e(r.badge || r.kind)} · ${r.meal} · 2026-11 历史资料</small>${r.name === "秀里农庄" ? '<p class="inline-warning">参考营业至 18:00，正餐请 17:00 前到；勿套用 17:40 简餐节点。</p>' : ""}</div><button class="save-mark" data-favorite="${r.id}" aria-label="收藏 ${e(r.name)}" aria-pressed="${state.favorites.includes(r.id)}">${state.favorites.includes(r.id) ? "已藏" : "收藏"}</button></article>`).join("") || '<p class="empty">这组条件下暂无餐饮，请调整筛选。</p>'}</div>`;
}
export function restaurantDetail(r, state) {
  const index = planRows(r.day, r.plan || state.plan).findIndex(([t]) =>
    r.time.includes(t),
  );
  return `<p class="status">${e(r.badge || r.kind)} · 原稿参考，营业待核实</p><p>${e(r.description)}</p><p>${e(r.note)}</p>${r.phone ? `<p>原稿公开订餐电话：<a href="tel:${r.phone}">${r.phone}</a></p>` : ""}<p>D${r.day} · ${e(r.time)} · ${e(r.meal)}${r.plan ? " · 仅 B 方案" : ""}</p><div class="detail-actions"><button class="button" data-jump-node="${r.day}:${Math.max(0, index)}:${r.plan || ""}">前往行程节点</button><button class="button" data-favorite="${r.id}" aria-pressed="${state.favorites.includes(r.id)}">${state.favorites.includes(r.id) ? "已收藏，点击取消" : "收藏这张饭桌"}</button><button class="text-button" data-tasted="${r.id}" aria-pressed="${state.tasted.includes(r.id)}">${state.tasted.includes(r.id) ? "已品尝 ✓" : "标记已品尝"}</button>${link("真实地图搜索", mapLink(`黄山市 ${r.name.split("/")[0]}`))}</div>${sourceNote}<button class="underlined" data-sources="food">查看原始美食来源</button>`;
}

export function renderTransport(state) {
  const price = state.plan === "A" ? 710 : 583;
  return `<div class="transport-grid"><article class="rail-ticket">${art("train")}<div><p class="eyebrow">OUTWARD · JAN 01</p><h3>北京南 <span>至</span> 黄山北</h3><div class="rail-times"><b>06:56<small>北京南</small></b><span>G87 · 5h17</span><b>12:13<small>黄山北</small></b></div><p>原稿首选 · 二等座约 ¥660 / 人</p></div></article><article class="rail-ticket return-ticket"><div><p class="eyebrow">RETURN · JAN 03 · 方案 ${state.plan}</p><h3>黄山北 <span>至</span> 北京南</h3><div class="rail-times"><b>${state.plan === "A" ? "11:55" : "17:57"}<small>黄山北</small></b><span>${state.plan === "A" ? "5h42" : "5h38"}</span><b>${state.plan === "A" ? "17:37" : "23:35"}<small>北京南</small></b></div><p>二等座约 ${money(price)} / 人 · 车次号待开售确认</p>${planSwitch(state.plan)}<p class="inline-warning">${state.plan === "A" ? "预计 12/20 前后关注开售；10:20 带行李赴车站。" : "预计 12/20 前后关注开售；先寄存、13:30 取行李；到京后深夜接驳须另安排。"}</p></div></article></div><div class="transport-footer"><p class="source-note">以上均为 2026-11 原稿时刻与价格，2027 年开售以 12306 为准。12/18 去程、12/20 返程仅为预计窗口。</p><button class="underlined" data-transport>备选车次、班车全时刻与接驳</button></div>`;
}

export function renderChecklist(state) {
  const list = [...reference.checklist, ...state.customChecks],
    done = list.filter((x) => state.checks[x.id]).length;
  return `<div class="checklist-progress"><strong>${done} <small>/ ${list.length} 已备妥</small></strong><progress max="${list.length}" value="${done}"></progress></div><p class="source-note">预约日期为原稿建议，实际可售日待确认。返程 ${state.plan}：${state.plan === "A" ? "11:55，退房直接带行李" : "17:57，确认寄存与深夜到京接驳"}。</p><div class="checklist-groups">${[
    "预订",
    "随身",
    "复核",
    "自定义",
  ]
    .map((g, i) => {
      const entries = list.filter((c) => c.group === g);
      return entries.length
        ? `<details ${i === 0 ? "open" : ""}><summary>${g === "预订" ? "预订与预约" : g === "随身" ? "随身物品" : g === "复核" ? "落地与行前复核" : g} <span>${entries.filter((c) => state.checks[c.id]).length}/${entries.length}</span></summary><div>${entries.map((c) => `<div class="check-item"><label><input type="checkbox" data-check="${c.id}" ${state.checks[c.id] ? "checked" : ""}><span><b>${e(c.label)}</b>${c.when ? `<small>${e(c.when)}</small>` : ""}${c.note ? `<small>${e(c.note)}</small>` : ""}</span></label>${g === "自定义" ? `<button class="icon-button" data-delete-check="${c.id}" aria-label="删除此事项">×</button>` : ""}</div>`).join("")}</div></details>`
        : "";
    })
    .join("")}</div>`;
}
export function renderBudget(state) {
  const rows = budgetRows(state),
    total = rows.reduce((s, r) => s + (r.amount ?? 0), 0),
    actual = rows.reduce((s, r) => s + (r.actual ?? 0), 0),
    unknown = rows.some((r) => r.amount === null);
  return `<div class="tool-title"><h3>两个人的山水账</h3><button class="text-button" data-reset-budget>恢复估算</button></div><div class="budget-total"><span>${unknown ? "已知费用小计" : "预计双人合计"}</span><strong id="budget-total">${money(total)}</strong><small>人均 ${money(total / 2)}${unknown ? " + 待估算项" : ""} · 已记实际 ${money(actual)}</small></div><div class="budget-table"><div class="budget-labels"><span>项目</span><span>预计 / 元</span><span>实际 / 元</span></div>${rows.map((r) => `<div class="budget-row"><label for="estimate-${r.id}">${e(r.name)}<small>${e(r.note || "自定义支出")}</small></label><input id="estimate-${r.id}" type="number" min="0" max="100000000" step="0.01" data-budget-id="${r.id}" data-budget-kind="estimate" value="${r.amount ?? ""}" placeholder="待估算" aria-label="${e(r.name)}预计费用"><input type="number" min="0" max="100000000" step="0.01" data-budget-id="${r.id}" data-budget-kind="actual" value="${r.actual ?? ""}" placeholder="未记" aria-label="${e(r.name)}实际费用">${r.id.startsWith("extra-") ? `<button class="text-button" data-remove-budget="${r.id}">删除</button>` : ""}</div>`).join("")}</div><p class="source-note">门票沿用原稿约 ¥420；原分项实加 ¥416。秀里夜场若另收费约加 ¥120，包车参考总额约 ¥6960。</p>${unknown ? '<p class="inline-warning">B 新增费用尚未填入，总额不完整。高铁已按原稿减少 ¥254。</p>' : ""}<form id="add-budget" class="inline-form"><input name="name" placeholder="新增预算项目" aria-label="新增预算项目名称" maxlength="60" required><input name="amount" type="number" min="0" max="100000000" step="0.01" placeholder="金额" aria-label="新增预算金额" required><button class="button">添一笔</button></form>`;
}

export function journalForm(day, entry = null, plan = "A") {
  const fields = [
    ["place", "今天去了哪里"],
    ["favoriteView", "最喜欢的风景"],
    ["food", "今天吃了什么"],
    ["fun", "今天的趣事"],
    ["quote", "想记住的一句话"],
  ];
  const nodes = planRows(day, entry?.plan || plan);
  return `<form id="memory-form" class="memory-form" data-entry-id="${entry?.id || ""}" data-node-plan="${entry?.plan || plan}"><div class="memory-form-header"><span class="date-stamp">2027<br>JAN 0${day}</span><div><h3>${entry ? "继续写这一天" : "给这一天，留一点笔墨"}</h3><p>不必写得完整，一句话也值得留下。</p></div></div><div class="memory-fields"><label>同行者昵称<input name="nickname" value="${e(entry?.nickname || "")}" placeholder="用昵称记住我们" maxlength="80"></label><label>关联行程节点<select name="node"><option value="">不指定</option>${nodes.map(([time, desc], i) => `<option value="${day}:${i}" ${entry?.node === `${day}:${i}` ? "selected" : ""}>${time} ${e(desc.slice(0, 24))}</option>`).join("")}</select></label>${fields.map(([id, name]) => `<label>${name}<input name="${id}" value="${e(entry?.[id] || "")}" maxlength="500" placeholder="${id === "quote" ? "把这一刻写下来…" : "随手记一点…"}"></label>`).join("")}</div><label class="diary-label">自由日记<textarea name="body" rows="4" maxlength="20000" placeholder="关于今天，我还想记住……">${e(entry?.body || "")}</textarea></label><div id="pending-photos" class="pending-photos"></div><div class="memory-form-actions"><label class="button file-label">添几张照片<input id="photos-input" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden></label><span class="source-note">最多 12 张 · JPG / PNG / WebP · 自动缩至最长边 1600px</span><button type="submit" class="button primary" id="save-memory">${entry ? "保存修改" : "收进纪念册"}</button>${entry ? '<button type="button" class="text-button" data-cancel-edit>取消编辑</button>' : ""}</div></form>`;
}
export function conflictsHtml() {
  return (
    conflicts
      .map(
        ([name, desc]) =>
          `<article class="info-block"><h3>${name}</h3><p>${desc}</p></article>`,
      )
      .join("") + sourceNote
  );
}
export function sourceHtml(filter) {
  return `<p>两份原始 HTML 为内容来源，整理日期均为 2026-11-23。本项目保留其引用，不代表这些网页、价格、营业和演出已经重新核验。原稿节假日、充电宝规则等也需以正式公告为准。</p><ol class="sources-list">${reference.sources
    .filter((s) => !filter || s.document === filter)
    .map(
      (s) =>
        `<li>${link(s.title, s.url)}<small>原稿引用 · ${s.asOf}</small></li>`,
    )
    .join("")}</ol>`;
}
