import reference from "./reference.json" with { type: "json" };
export { reference };
export const trip = {
  title: "烟雨入徽州",
  subtitle: "山水之间，三日人间。",
  start: "2027-01-01T00:00:00+08:00",
  end: "2027-01-04T00:00:00+08:00",
  people: 2,
  asOf: "2026-11-23",
};
export const dayMeta = [
  {
    day: 1,
    title: "寻灯",
    subtitle: "初入徽州，循水街赴一场灯火",
    places: "北京南 · 西溪南 · 唐模",
    art: "tangmo",
    theme: "寻一盏灯，照见旧时人间。",
  },
  {
    day: 2,
    title: "入画",
    subtitle: "从祠堂书页，走进蓝调夜色",
    places: "碧山 · 秀里",
    art: "bishan",
    theme: "把脚步放慢，让生活写进风景。",
  },
  {
    day: 3,
    title: "归途",
    subtitle: "把晨雾留在眼里，把故事带回家",
    places: "西溪南 · 北京南",
    art: "xixinan",
    theme: "山水不散，来日再相见。",
  },
];
export const places = [
  {
    id: "beijing",
    name: "北京南站",
    offMap: true,
    description:
      "去程出发及返程抵达站，不在徽州局部示意图范围。原稿建议去程 06:20 前到站；深夜返京须提前安排接驳。",
    query: "北京市北京南站",
  },
  {
    id: "station",
    name: "黄山北站",
    x: 69,
    y: 78,
    description: "高铁及旅游客运中心接驳点。到西溪南约 10 分钟、15—25 元。",
    query: "黄山北站",
  },
  {
    id: "xixinan",
    name: "西溪南",
    x: 64,
    y: 60,
    description: "冬日枫杨林、板凳桥、老屋阁与绿绕亭。免费，建议 2—3 小时。",
    query: "黄山市西溪南古村落",
  },
  {
    id: "suin",
    name: "素隐 SuIn",
    x: 73,
    y: 62,
    description: "西溪南村祠堂前 3 号，连住两晚；到枫杨林步行约 5—8 分钟。",
    query: "黄山素隐SuIn设计师原宿西溪南古村落店",
  },
  {
    id: "tangmo",
    name: "唐模",
    x: 85,
    y: 40,
    description: "水街与水口园林；Day 1 14:45 入村，18:18 鳌鱼灯暂定，须确认。",
    query: "黄山市唐模景区",
  },
  {
    id: "yixian",
    name: "黟县汽车站",
    x: 28,
    y: 55,
    description: "Day 2 班车 08:05—09:00，26 元/人；换乘短途出租车。",
    query: "黟县汽车站",
  },
  {
    id: "bishan",
    name: "碧山",
    x: 14,
    y: 34,
    description: "村巷、云门塔、祠堂书局与工销社。县城打车约 3 公里、12 元。",
    query: "黟县碧山村",
  },
  {
    id: "xiuli",
    name: "秀里",
    x: 35,
    y: 22,
    description: "影视村与迁建徽宅。18:00—19:30 夜游暂定；19:35 预约车接回。",
    query: "黟县秀里影视村",
  },
  {
    id: "qiankou",
    name: "潜口民宅",
    x: 69,
    y: 30,
    description:
      "仅 B 方案。原稿参考：免费、08:00—16:30、周一闭馆；当天公告为准。",
    query: "黄山市潜口民宅博物馆",
  },
  {
    id: "yansi",
    name: "岩寺老街",
    x: 88,
    y: 70,
    description: "仅 B 方案。12:00 午餐与老街小吃，13:30 回民宿取行李。",
    query: "黄山市徽州区岩寺老街",
  },
];
export const dishes = [
  {
    id: "fish",
    name: "臭鳜鱼",
    en: "MANDARIN FISH",
    description: "蒜瓣肉，咸鲜微辣。按条卖，先问价，两人选小条。",
    where: "西溪南 · 唐模 · 岩寺",
    sprite: 0,
  },
  {
    id: "tofu",
    name: "毛豆腐",
    en: "FERMENTED TOFU",
    description: "煎后外皮焦香、内里绵软，蘸辣酱。先点一小份尝尝。",
    where: "古村餐馆 · 岩寺老街",
    sprite: 1,
  },
  {
    id: "bacon",
    name: "刀板香",
    en: "CURED PORK & BAMBOO",
    description: "咸肉蒸笋，冬日下饭；原稿推荐碧山猪栏酒吧配米酒。",
    where: "碧山 · 猪栏酒吧",
    sprite: 2,
  },
  {
    id: "pot",
    name: "徽州一品锅",
    en: "HUIZHOU HOT POT",
    description: "层层码起的暖锅。两个人询问小份，别一次点太多。",
    where: "徽菜馆 · 小份优先",
    sprite: 3,
  },
  {
    id: "cake",
    name: "蟹壳黄烧饼",
    en: "SESAME PASTRY",
    description: "可在黄山北站、岩寺老街打包，作车上干粮。",
    where: "黄山北 · 岩寺老街",
    sprite: 4,
  },
  {
    id: "snacks",
    name: "石头馃与包袱饺",
    en: "A TASTE OF THE VILLAGE",
    description: "原稿中的地方小吃。以店内实际售卖为准，未提供单价。",
    where: "西溪南 · 老街",
    sprite: 5,
  },
];
export const baseBudget = [
  {
    id: "rail",
    name: "高铁往返",
    amount: 2740,
    note: "去程 660×2 + A 返程 710×2；B 返程 583×2",
  },
  {
    id: "stay",
    name: "住宿两晚",
    amount: 2000,
    note: "1000 元/晚估算，实际以订单为准",
  },
  {
    id: "day2",
    name: "第二天交通",
    amount: 240,
    note: "班车 + 短途打车 + 夜间单程车，约 225—255 元",
  },
  { id: "local", name: "市内交通", amount: 150, note: "车站与唐模往返" },
  {
    id: "tickets",
    name: "景区门票",
    amount: 420,
    note: "原稿取整；160 + 116 + 140 = 416。秀里夜游另收费时需加预算",
  },
  {
    id: "food",
    name: "三日餐饮",
    amount: 900,
    note: "150 元/人/天 × 2 人 × 3 天",
  },
];
export const conflicts = [
  [
    "入住时间",
    "原稿详细行程写 14:00 后，住宿章节写 15:00 后。默认中午仅寄存行李，正式入住请向民宿确认。",
  ],
  [
    "第三日早餐",
    "A 采用详细行程 08:50（前晚约 08:45），B 为 09:00；住宿与清单另写 07:20，美食标题另含 07:00。全部保留，须向民宿核实。",
  ],
  [
    "Day 1 回村",
    "概览约 20:00 回；详细行程为 19:15 离场、19:35 到民宿。页面采用详细行程，散场与车程仍可能变化。",
  ],
  [
    "秀里票种",
    "日场约 60—80 元；18.8 元起夜游、38.8 元门票+咖啡为 2026-11 平台参考价，不等同于 2027 元旦票价，是否连场待核实。",
  ],
  [
    "秀里晚餐",
    "时间线为 17:40 简餐；秀里农庄参考营业至 18:00，若吃正餐须 17:00 前到。不可按 17:40 去吃完整正餐。",
  ],
  [
    "预约与购票日期",
    "12/1—12/15 订班车等属于建议安排，另一处建议提前一天购票；12/18、12/20 为高铁预计开售窗口，实际以 App 可售日和起售时间为准。",
  ],
  [
    "预算与 B 方案",
    "逐项相加为 6450 元；B 高铁有依据减少 254 元。新增交通、餐饮、深夜到京交通均待估算，不默认零元。",
  ],
  [
    "天气与活动",
    "晨雾、烟雨、日落为氛围或历史参考。夜游、火壶、打铁花和冬季营业均未针对 2027 元旦复核。",
  ],
];
export function getCountdown(now = new Date()) {
  const start = +new Date(trip.start),
    end = +new Date(trip.end),
    n = +now;
  if (n >= end)
    return { mode: "memory", label: "山水不散，回忆正长", value: "回忆模式" };
  if (n >= start)
    return {
      mode: "travel",
      label: "正在度过三日人间",
      value: `旅途第 ${Math.floor((n - start) / 86400000) + 1} 天`,
    };
  const d = start - n;
  return {
    mode: "before",
    label: "距离我们的冬日之约",
    value: `${Math.floor(d / 86400000)} 天 ${Math.floor(d / 3600000) % 24} 时 ${Math.floor(d / 60000) % 60} 分`,
  };
}
export function planRows(day, plan = "A") {
  return reference.plans[day === 3 ? plan : `day${day}`];
}
export function villageRoute(id) {
  if (id === "bishan")
    return reference.plans.day2
      .filter(([time]) => ["09:20", "10:00", "10:50"].includes(time))
      .map(([time, text]) => `${time} ${text}`)
      .join(" ");
  const day = id === "tangmo" ? 1 : id === "xixinan" ? 3 : 2;
  return (
    planRows(day, "A").find(([, text]) => text.includes("动线"))?.[1] ||
    reference.villages.find((v) => v.id === id)?.fields["必看"] ||
    ""
  );
}
export function placeFor(day, time, description = "") {
  if (day === 1)
    return time < "12:13"
      ? "beijing"
      : time < "14:20"
        ? "xixinan"
        : time < "19:35"
          ? "tangmo"
          : "suin";
  if (day === 2)
    return time < "07:20"
      ? "suin"
      : time < "09:00"
        ? "station"
        : time === "09:00"
          ? "yixian"
          : time < "13:00"
            ? "bishan"
            : time < "20:50"
              ? "xiuli"
              : "suin";
  if (/到京/.test(description)) return "beijing";
  if (/潜口/.test(description)) return "qiankou";
  if (/岩寺/.test(description)) return "yansi";
  return time >= "10:20" && /站|北京/.test(description) ? "station" : "xixinan";
}
export function mealRestaurants(day, time, plan) {
  return reference.restaurants.filter(
    (r) =>
      r.day === day &&
      (!r.plan || r.plan === plan) &&
      (r.time.includes(time) ||
        (day === 2 && time === "16:30" && r.kind === "轻食")),
  );
}
export function budgetRows(state) {
  return [
    ...baseBudget.map((b) => ({
      ...b,
      amount:
        (state.budget[b.id]?.estimate ?? b.amount) +
        (b.id === "rail" && state.plan === "B" ? -254 : 0),
      actual: state.budget[b.id]?.actual ?? null,
    })),
    ...(state.extraBudget || []),
    ...(state.plan === "B"
      ? [
          {
            id: "b-extra",
            name: "B 新增交通、餐饮与深夜接驳",
            amount: state.budget["b-extra"]?.estimate ?? null,
            actual: state.budget["b-extra"]?.actual ?? null,
            note: "金额待估算，不计作零元；填写后计入小计",
          },
        ]
      : []),
  ];
}
