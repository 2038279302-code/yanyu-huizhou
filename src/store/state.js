export const KEY = "huizhou-journey-v1";
const initial = () => ({
  version: 1,
  plan: "A",
  day: 1,
  quiet: matchMedia("(prefers-reduced-motion: reduce)").matches,
  rain: true,
  detailed: false,
  checks: { booked: true },
  customChecks: [],
  budget: {},
  extraBudget: [],
  favorites: [],
  tasted: [],
});
let error = "";
export function readState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial();
    const s = JSON.parse(raw);
    if (s.version !== 1 || !["A", "B"].includes(s.plan))
      throw Error("版本不兼容");
    return { ...initial(), ...s };
  } catch {
    error = "无法读取上次设置，已使用默认视图；原有数据未被主动删除。";
    return initial();
  }
}
export let state = readState();
export function getStorageError() {
  return error;
}
export function update(patch) {
  const next = { ...state, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    state = next;
    return true;
  } catch {
    window.dispatchEvent(new CustomEvent("storage-failure"));
    return false;
  }
}
export function toggleList(key, id) {
  const list = state[key].includes(id)
    ? state[key].filter((x) => x !== id)
    : [...state[key], id];
  return update({ [key]: list });
}
export function validateState(s) {
  if (!s || s.version !== 1 || !["A", "B"].includes(s.plan))
    throw Error("备份版本或返程方案无效");
  if (!Number.isInteger(s.day) || s.day < 1 || s.day > 3)
    throw Error("旅行日期无效");
  for (const k of ["favorites", "tasted"])
    if (!Array.isArray(s[k]) || s[k].some((x) => typeof x !== "string"))
      throw Error("收藏数据不完整");
  if (
    !Array.isArray(s.customChecks) ||
    s.customChecks.some(
      (x) => typeof x.id !== "string" || typeof x.label !== "string",
    )
  )
    throw Error("清单格式不正确");
  if (
    !s.checks ||
    typeof s.checks !== "object" ||
    !s.budget ||
    typeof s.budget !== "object" ||
    !Array.isArray(s.extraBudget)
  )
    throw Error("预算或清单数据不完整");
  for (const row of Object.values(s.budget)) {
    for (const k of ["estimate", "actual"])
      if (
        row[k] !== null &&
        row[k] !== undefined &&
        (!Number.isFinite(row[k]) || row[k] < 0 || row[k] > 1e8)
      )
        throw Error("预算金额无效");
  }
  for (const row of s.extraBudget)
    if (
      typeof row.id !== "string" ||
      typeof row.name !== "string" ||
      !Number.isFinite(row.amount) ||
      row.amount < 0 ||
      row.amount > 1e8
    )
      throw Error("额外支出数据无效");
  return { ...initial(), ...s, quiet: !!s.quiet, rain: !!s.rain };
}
