import {
  trip,
  reference,
  getCountdown,
  dayMeta,
  places,
  dishes,
  baseBudget,
  planRows,
  placeFor,
  villageRoute,
} from "./data/trip.js";
import {
  state,
  update,
  toggleList,
  getStorageError,
  validateState,
} from "./store/state.js";
import {
  allEntries,
  writeEntry,
  deleteEntry,
  compressPhoto,
  backup,
  decodeBackup,
  replaceEntries,
} from "./store/journal.js";
import {
  escape as e,
  art,
  toast,
  modal,
  link,
  mapLink,
  sourceNote,
} from "./components/ui.js";
import {
  shell,
  renderJourney,
  renderMap,
  renderDishes,
  renderRestaurants,
  renderTransport,
  renderChecklist,
  renderBudget,
  journalForm,
  restaurantDetail,
  conflictsHtml,
  sourceHtml,
} from "./components/pages.js";

document.querySelector("#app").innerHTML = shell(state);
let mapDay = "all",
  mapPlace = "xixinan",
  memoryDay = 1,
  editing = null,
  pendingPhotos = [],
  photoUrls = [],
  entryUrls = [],
  uploading = false;
const $ = (s) => document.querySelector(s);
const filters = () => Object.fromEntries(new FormData($("#food-filters")));
function paintJourney() {
  $("#journey-content").innerHTML = renderJourney(state);
}
function paintMap() {
  $("#map-content").innerHTML = renderMap(state, mapDay, mapPlace);
}
function paintFood() {
  $("#dish-list").innerHTML = renderDishes(state);
  $("#restaurant-list").innerHTML = renderRestaurants(state, filters());
}
function paintPacking() {
  $("#checklist-content").innerHTML = renderChecklist(state);
  const list = [...reference.checklist, ...state.customChecks];
  const n = list.filter((x) => state.checks[x.id]).length;
  $("#home-progress").value = Math.round((n / list.length) * 100);
  $("#home-progress-text").textContent = `${n}/${list.length} 已备妥`;
  $("#budget-content").innerHTML = renderBudget(state);
}
function paintTransport() {
  $("#transport-content").innerHTML = renderTransport(state);
}
function applyAtmosphere() {
  document.documentElement.classList.toggle("quiet", state.quiet);
  document.documentElement.classList.toggle("no-rain", !state.rain);
  $("[data-quiet]").setAttribute("aria-pressed", String(state.quiet));
  $("[data-rain]").setAttribute("aria-pressed", String(state.rain));
  $("[data-rain]").textContent = `细雨 ${state.rain ? "开" : "关"}`;
}
function changePlan(plan) {
  if (!["A", "B"].includes(plan) || plan === state.plan) return;
  if (update({ plan })) {
    paintJourney();
    paintMap();
    paintFood();
    paintPacking();
    paintTransport();
    toast(`已切换返程 ${plan}，行程、地图、美食、交通、提醒与预算已联动。`);
  }
}
function jumpNode(day, index, plan) {
  if (plan) changePlan(plan);
  update({ day: +day });
  paintJourney();
  $("#detail-dialog").close();
  location.hash = "journey";
  requestAnimationFrame(() => {
    const node = $(`#node-${day}-${index}`);
    if (node) {
      node.open = true;
      node.scrollIntoView({
        behavior: state.quiet ? "instant" : "smooth",
        block: "center",
      });
    }
  });
}
function paintPending() {
  photoUrls.forEach(URL.revokeObjectURL);
  photoUrls = [];
  $("#pending-photos").innerHTML = pendingPhotos
    .map((p) => {
      const url = URL.createObjectURL(p.blob);
      photoUrls.push(url);
      return `<div class="pending-photo"><img src="${url}" alt="待保存的旅行照片"><input data-caption="${p.id}" value="${e(p.caption)}" placeholder="给照片写句话" maxlength="300" aria-label="照片说明"><button type="button" class="text-button" data-remove-photo="${p.id}">移除</button></div>`;
    })
    .join("");
}
function paintMemoryForm(entry = null) {
  editing = entry;
  pendingPhotos = entry ? entry.photos.map((p) => ({ ...p })) : [];
  $("#journal-form").innerHTML = journalForm(memoryDay, entry, state.plan);
  paintPending();
}
async function paintEntries() {
  try {
    const entries = (await allEntries())
      .filter((x) => x.day === memoryDay)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    entryUrls.forEach(URL.revokeObjectURL);
    entryUrls = [];
    $("#journal-entries").innerHTML = entries.length
      ? entries
          .map(
            (entry) =>
              `<article class="journal-entry"><div class="entry-header"><span class="eyebrow">JAN 0${entry.day}, 2027 · ${e(entry.nickname || "我们的旅行")}</span><button class="text-button" data-star-entry="${entry.id}" aria-pressed="${!!entry.favorite}">${entry.favorite ? "珍藏 ✓" : "珍藏这一刻"}</button></div>${entry.quote ? `<blockquote>“${e(entry.quote)}”</blockquote>` : ""}<dl>${[
                ["place", "去了哪里"],
                ["favoriteView", "喜欢的风景"],
                ["food", "吃了什么"],
                ["fun", "趣事"],
              ]
                .filter(([k]) => entry[k])
                .map(
                  ([k, n]) => `<div><dt>${n}</dt><dd>${e(entry[k])}</dd></div>`,
                )
                .join(
                  "",
                )}</dl><p class="diary-body">${e(entry.body)}</p>${entry.node ? `<p class="source-note">关联行程：${e(entry.nodeLabel || entry.node)}</p>` : ""}<div class="photo-collage">${entry.photos
                .map((p) => {
                  const url = URL.createObjectURL(p.blob);
                  entryUrls.push(url);
                  return `<figure><button class="photo-preview" data-preview-photo="${entry.id}:${p.id}" aria-label="放大照片"><img src="${url}" alt="${e(p.caption || "旅行照片")}" loading="lazy"></button><figcaption>${e(p.caption || "这一刻，留在这里。")}</figcaption></figure>`;
                })
                .join(
                  "",
                )}</div><div class="entry-actions"><button class="underlined" data-edit-entry="${entry.id}">继续写</button><button class="text-button" data-delete-entry="${entry.id}">删除记录</button></div></article>`,
          )
          .join("")
      : `<div class="memory-empty"><span class="empty-postcard">山水<br>待寄</span><h3>这页留白，等你落笔。</h3><p>一张照片、一句随手写下的话，<br>都会成为这趟旅途的回声。</p></div>`;
  } catch (err) {
    $("#journal-entries").innerHTML =
      `<p class="inline-warning">${e(err.message)}</p>`;
  }
}
function confirmAction(title, message, action) {
  modal(
    title,
    `<p>${e(message)}</p><button class="button primary" id="confirm-action">确认继续</button>`,
  );
  $("#confirm-action").onclick = async () => {
    try {
      await action();
      $("#detail-dialog").close();
    } catch (err) {
      toast(err.message);
    }
  };
}
function refreshAll() {
  paintJourney();
  paintMap();
  paintFood();
  paintPacking();
  paintTransport();
  applyAtmosphere();
}
refreshAll();
paintMemoryForm();
await paintEntries();
function countdown() {
  const c = getCountdown();
  $("#countdown").textContent = `${c.label} · ${c.value}`;
  document.documentElement.dataset.tripMode = c.mode;
}
countdown();
setInterval(countdown, 60000);
if (getStorageError()) toast(getStorageError());
window.addEventListener("storage-failure", () =>
  toast("设置未能保存，可能是空间不足或存储被禁用。请先导出备份后重试。"),
);
window.addEventListener("storage", (event) => {
  if (event.key === "huizhou-journey-v1")
    toast("另一页面修改了旅行设置；请刷新以读取最新内容。");
});
document.addEventListener("visibilitychange", () => {
  document.documentElement.classList.toggle("paused", document.hidden);
});
matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
  "change",
  (ev) => {
    if (ev.matches) {
      update({ quiet: true });
      applyAtmosphere();
    }
  },
);

document.addEventListener("click", async (event) => {
  const target = event.target.closest("button,a,label,[data-place]");
  if (!target) return;
  try {
    if (target.matches("[data-close-dialog]")) $("#detail-dialog").close();
    if (target.dataset.plan) changePlan(target.dataset.plan);
    if (target.matches("[data-quiet]")) {
      update({ quiet: !state.quiet });
      applyAtmosphere();
    }
    if (target.matches("[data-rain]")) {
      update({ rain: !state.rain });
      applyAtmosphere();
    }
    if (target.dataset.day) {
      update({ day: +target.dataset.day });
      paintJourney();
    }
    if (target.dataset.selectDay) {
      update({ day: +target.dataset.selectDay });
      paintJourney();
    }
    if (target.matches("[data-density]")) {
      update({ detailed: !state.detailed });
      paintJourney();
    }
    if (target.dataset.mapDay) {
      mapDay = target.dataset.mapDay === "all" ? "all" : +target.dataset.mapDay;
      paintMap();
    }
    if (target.dataset.place) {
      mapPlace = target.dataset.place;
      paintMap();
      $(`[data-place="${mapPlace}"]`)?.focus({ preventScroll: true });
    }
    if (target.dataset.focusPlace) {
      mapPlace = target.dataset.focusPlace;
      mapDay = state.day;
      paintMap();
      $("#detail-dialog").close();
      location.hash = "map";
    }
    if (target.dataset.placeItinerary) {
      const pid = target.dataset.placeItinerary;
      let found;
      for (const d of [1, 2, 3]) {
        const index = planRows(d, state.plan).findIndex(
          ([t, desc]) => placeFor(d, t, desc) === pid,
        );
        if (index >= 0) {
          found = [d, index];
          break;
        }
      }
      if (found) jumpNode(...found);
      else toast("该点仅在第三日 B 方案中，切换 B 后可查看。");
    }
    if (target.dataset.village) {
      const v = reference.villages.find((v) => v.id === target.dataset.village);
      modal(
        v.title,
        `${art(v.id, "modal-art")}<p class="source-note">原创 AI 水彩氛围示意，非实景照片</p><div class="pre-wrap">${e(v.details)}</div><h3>推荐动线</h3><p>${e(villageRoute(v.id))}</p><div class="detail-actions"><button class="button" data-focus-place="${v.id}">查看手绘地图</button>${link("真实地图搜索", mapLink(places.find((p) => p.id === v.id).query))}<button class="underlined" data-art-preview="${v.id}">放大插画</button></div>${sourceNote}`,
      );
    }
    if (target.dataset.artPreview)
      modal(
        "山水一页 · 氛围示意",
        `${art(target.dataset.artPreview, "large-art")}<p class="source-note">原创 AI 水彩，非场所真实照片。</p>`,
      );
    if (target.dataset.restaurant) {
      const r = reference.restaurants.find(
        (r) => r.id === target.dataset.restaurant,
      );
      modal(r.name, restaurantDetail(r, state));
    }
    if (target.dataset.jumpNode)
      jumpNode(...target.dataset.jumpNode.split(":"));
    if (target.dataset.favorite) {
      const id = target.dataset.favorite;
      toggleList("favorites", id);
      paintFood();
      document.querySelectorAll(`[data-favorite="${id}"]`).forEach((b) => {
        b.setAttribute("aria-pressed", String(state.favorites.includes(id)));
        if (b.closest("dialog"))
          b.textContent = state.favorites.includes(id)
            ? "已收藏，点击取消"
            : "收藏这张饭桌";
      });
    }
    if (target.dataset.tasted) {
      toggleList("tasted", target.dataset.tasted);
      paintFood();
      if (target.closest("dialog")) {
        target.setAttribute(
          "aria-pressed",
          String(state.tasted.includes(target.dataset.tasted)),
        );
        target.textContent = state.tasted.includes(target.dataset.tasted)
          ? "已品尝 ✓"
          : "标记已品尝";
      }
    }
    if (target.matches("[data-wishlist]")) {
      const saved = [...dishes, ...reference.restaurants].filter((x) =>
        state.favorites.includes(x.id),
      );
      modal(
        "我的美食心愿单",
        saved.length
          ? saved
              .map(
                (x) =>
                  `<article class="info-block"><h3>${e(x.name)}</h3><p>${e(x.description)}</p>${x.day ? `<button class="underlined" data-restaurant="${x.id}">查看餐厅详情${x.plan ? " · 仅 B 方案" : ""}</button>` : ""}<button class="text-button" data-favorite="${x.id}" aria-pressed="true">取消收藏</button></article>`,
              )
              .join("")
          : "<p>盖个想吃印，把喜欢的味道先收起来。</p>",
      );
    }
    if (target.dataset.night) {
      const d = +target.dataset.night;
      modal(
        d === 1 ? "唐模 · 满池娇，独占鳌头" : "秀里 · 蓝调与鱼灯",
        `${art(d === 1 ? "night" : "fish", "modal-art")}<p>${d === 1 ? "原稿参考每晚 18:18，约 40 分钟—1 小时；美人靠一侧可拍灯与倒影。17:30 是否换票待确认。" : "原稿参考周二至周六 18:00—19:30；火壶、打铁花、篝火以现场公告为准。提前 15 分钟到巡游内侧；19:35 预约车接回。"}</p><p class="inline-warning">2027 元旦排期未复核，请勿仅凭旧攻略到场。</p><button class="button" data-jump-node="${d}:${planRows(d).findIndex(([t]) => t === (d === 1 ? "18:18" : "18:00"))}:">查看当日安排</button>${sourceNote}`,
      );
    }
    if (target.matches("[data-stay-details]"))
      modal(
        "素隐 · 入住前的四问",
        `<div class="pre-wrap">${e(reference.sections[4].text)}</div><p class="inline-warning">入住 14:00 / 15:00、早餐 07:20 / 08:50 / 09:00 存在不同口径。第三天默认随 A/B 时间线，前一晚联系民宿确认。</p>${sourceNote}`,
      );
    if (target.matches("[data-transport]"))
      modal(
        "车次备选与交通接驳全表",
        `<div class="pre-wrap">${e(reference.sections[1].text)}</div>${sourceNote}<p>${link("12306 官方购票", "https://www.12306.cn/")}</p>`,
      );
    if (target.matches("[data-emergency]"))
      modal(
        "特殊情况 · 留有余地",
        `<p class="inline-warning">所有替代景区、演出、门票均为原稿历史参考，请确认当日开放与道路情况；不会自动更改行程。</p>${reference.contingencies.map(([t, d]) => `<article class="info-block"><h3>${e(t)}</h3><p>${e(d)}</p></article>`).join("")}`,
      );
    if (target.hasAttribute("data-library")) {
      const s = reference.sections[+target.dataset.library];
      modal(s.title, `<div class="pre-wrap">${e(s.text)}</div>${sourceNote}`);
    }
    if (target.matches("[data-conflicts]"))
      modal("原稿差异与待确认事项", conflictsHtml());
    if (target.matches("[data-sources]"))
      modal("资料来源与核验说明", sourceHtml(target.dataset.sources || null));
    if (target.matches("[data-reference]"))
      modal(
        "完整攻略资料库",
        `<p>两份原始 HTML 的全部章节正文在此保留，供查阅详细信息。时间线、餐饮等已抽取到对应模块。</p><h3>三日旅行攻略</h3>${reference.sections.map((s, i) => `<details class="library-section"><summary>${e(s.title)}</summary><div class="pre-wrap">${e(s.text)}</div></details>`).join("")}<h3>三日美食清单</h3>${reference.foodSections.map((s) => `<details class="library-section"><summary>${e(s.title)}</summary><div class="pre-wrap">${e(s.text)}</div></details>`).join("")}<button class="underlined" data-sources>展开全部来源链接</button>`,
      );
    if (target.dataset.deleteCheck) {
      update({
        customChecks: state.customChecks.filter(
          (x) => x.id !== target.dataset.deleteCheck,
        ),
      });
      paintPacking();
    }
    if (target.matches("[data-reset-checks]"))
      confirmAction(
        "恢复准备清单",
        "将恢复原始勾选状态并移除自定义事项，预算和纪念册保持原状。",
        () => {
          update({ checks: { booked: true }, customChecks: [] });
          paintPacking();
        },
      );
    if (target.matches("[data-reset-budget]"))
      confirmAction(
        "恢复原稿估算",
        "将清除预算修改、额外项目与已记实际费用，恢复当前方案的原稿估算。",
        () => {
          update({ budget: {}, extraBudget: [] });
          paintPacking();
        },
      );
    if (target.dataset.removeBudget) {
      update({
        extraBudget: state.extraBudget.filter(
          (r) => r.id !== target.dataset.removeBudget,
        ),
      });
      paintPacking();
    }
    if (target.dataset.memoryDay) {
      if (uploading) {
        toast("照片仍在处理，请稍等。");
        return;
      }
      const nextDay = +target.dataset.memoryDay;
      const change = async () => {
        memoryDay = nextDay;
        document
          .querySelectorAll("[data-memory-day]")
          .forEach((b) =>
            b.setAttribute(
              "aria-pressed",
              String(+b.dataset.memoryDay === memoryDay),
            ),
          );
        paintMemoryForm();
        await paintEntries();
      };
      if (
        pendingPhotos.length ||
        editing ||
        Array.from(new FormData($("#memory-form")).values()).some(
          (v) => typeof v === "string" && v.trim(),
        )
      )
        confirmAction(
          "切换纪念册日期",
          "当前未保存的文字与照片将被放下。可先关闭此窗保存，或继续切换日期。",
          change,
        );
      else await change();
    }
    if (target.dataset.removePhoto) {
      pendingPhotos = pendingPhotos.filter(
        (p) => p.id !== target.dataset.removePhoto,
      );
      paintPending();
    }
    if (target.matches("[data-cancel-edit]")) paintMemoryForm();
    if (target.dataset.editEntry) {
      const entry = (await allEntries()).find(
        (e) => e.id === target.dataset.editEntry,
      );
      paintMemoryForm(entry);
      $("#memory-form").scrollIntoView({
        block: "center",
        behavior: state.quiet ? "instant" : "smooth",
      });
    }
    if (target.dataset.deleteEntry)
      confirmAction(
        "删除这一页记录？",
        "此记录及照片将从当前浏览器删除。请先导出备份，删除后无法撤销。",
        async () => {
          await deleteEntry(target.dataset.deleteEntry);
          if (editing?.id === target.dataset.deleteEntry) paintMemoryForm();
          await paintEntries();
          toast("这页记录已删除。");
        },
      );
    if (target.dataset.starEntry) {
      const entry = (await allEntries()).find(
        (e) => e.id === target.dataset.starEntry,
      );
      await writeEntry({ ...entry, favorite: !entry.favorite });
      await paintEntries();
    }
    if (target.dataset.previewPhoto) {
      const [eid, pid] = target.dataset.previewPhoto.split(":");
      const entry = (await allEntries()).find((e) => e.id === eid),
        photo = entry.photos.find((p) => p.id === pid);
      const url = URL.createObjectURL(photo.blob);
      entryUrls.push(url);
      modal(
        photo.caption || "那一天的一帧",
        `<img class="full-photo" src="${url}" alt="${e(photo.caption || "旅行照片")}">`,
      );
    }
    if (target.matches("[data-export]")) {
      target.disabled = true;
      try {
        const data = await backup(state),
          blob = new Blob([JSON.stringify(data)], { type: "application/json" }),
          url = URL.createObjectURL(blob),
          a = document.createElement("a");
        a.href = url;
        a.download = `烟雨入徽州-完整备份-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast("备份已生成，含照片、日记、清单、预算与收藏。请妥善保管。");
      } finally {
        target.disabled = false;
      }
    }
  } catch (err) {
    toast(err.message || "操作未完成，请重试。");
  }
});

document.addEventListener("change", async (event) => {
  const target = event.target;
  try {
    if (target.closest("#food-filters"))
      $("#restaurant-list").innerHTML = renderRestaurants(state, filters());
    if (target.dataset.check) {
      const old = state.checks[target.dataset.check];
      if (
        !update({
          checks: { ...state.checks, [target.dataset.check]: target.checked },
        })
      )
        target.checked = !!old;
      paintPacking();
    }
    if (target.dataset.budgetId) {
      const id = target.dataset.budgetId,
        kind = target.dataset.budgetKind;
      let value = target.value === "" ? null : Number(target.value);
      if (
        value !== null &&
        (!Number.isFinite(value) || value < 0 || value > 1e8)
      ) {
        toast("请输入 0 到 100000000 之间的金额。");
        paintPacking();
        return;
      }
      if (kind === "estimate" && value === null && id !== "b-extra") {
        toast("已有预算项请填写金额；未发生可填 0。");
        paintPacking();
        return;
      }
      if (id.startsWith("extra-"))
        update({
          extraBudget: state.extraBudget.map((r) =>
            r.id === id
              ? { ...r, [kind === "estimate" ? "amount" : "actual"]: value }
              : r,
          ),
        });
      else {
        if (kind === "estimate" && id === "rail" && state.plan === "B")
          value += 254;
        update({
          budget: {
            ...state.budget,
            [id]: { ...state.budget[id], [kind]: value },
          },
        });
      }
      paintPacking();
    }
    if (target.id === "photos-input") {
      if (pendingPhotos.length + target.files.length > 12)
        throw Error("每条记录最多 12 张照片。");
      uploading = true;
      $("#save-memory").disabled = true;
      const photos = [];
      try {
        for (const file of target.files) photos.push(await compressPhoto(file));
        pendingPhotos.push(...photos);
        paintPending();
      } finally {
        uploading = false;
        $("#save-memory").disabled = false;
        target.value = "";
      }
    }
    if (target.id === "import-backup") {
      const file = target.files[0];
      if (!file) return;
      const data = await decodeBackup(file);
      const valid = validateState(data.state);
      target.value = "";
      confirmAction(
        "恢复这份旅行备份？",
        `备份包含 ${data.entries.length} 条记录。确认后会替换当前浏览器的日记、照片、清单、预算与收藏，请先导出当前备份。`,
        async () => {
          const oldEntries = await allEntries(),
            oldState = { ...state };
          if (!update(valid)) throw Error("设置存储不可用，导入已取消。");
          try {
            await replaceEntries(data.entries);
          } catch (err) {
            update(oldState);
            throw err;
          }
          refreshAll();
          paintMemoryForm();
          await paintEntries();
          toast("备份已恢复到当前浏览器。");
        },
      );
    }
  } catch (err) {
    toast(err.message || "处理未完成，请重试。");
    if (target.type === "file") target.value = "";
  }
});
document.addEventListener("input", (event) => {
  if (event.target.dataset.caption) {
    const p = pendingPhotos.find((p) => p.id === event.target.dataset.caption);
    if (p) p.caption = event.target.value;
  }
});
document.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target,
    data = new FormData(form);
  try {
    if (form.id === "add-check") {
      const label = data.get("label").trim();
      if (!label) return;
      update({
        customChecks: [
          ...state.customChecks,
          { id: crypto.randomUUID(), label, group: "自定义" },
        ],
      });
      paintPacking();
      form.reset();
    }
    if (form.id === "add-budget") {
      const name = data.get("name").trim(),
        amount = +data.get("amount");
      if (!name || !Number.isFinite(amount) || amount < 0 || amount > 1e8)
        return;
      update({
        extraBudget: [
          ...state.extraBudget,
          { id: `extra-${crypto.randomUUID()}`, name, amount, actual: null },
        ],
      });
      paintPacking();
    }
    if (form.id === "memory-form") {
      if (uploading) return;
      const values = Object.fromEntries(data);
      if (
        !pendingPhotos.length &&
        !Object.values(values).some((v) => String(v).trim())
      )
        throw Error("写一句话或添一张照片，再收进纪念册。");
      $("#save-memory").disabled = true;
      const node = values.node;
      const row = node
        ? planRows(memoryDay, form.dataset.nodePlan)[+node.split(":")[1]]
        : null;
      const entry = {
        ...values,
        id: editing?.id || crypto.randomUUID(),
        day: memoryDay,
        plan: form.dataset.nodePlan,
        createdAt: editing?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        favorite: editing?.favorite || false,
        nodeLabel: row ? `${row[0]} ${row[1].slice(0, 60)}` : "",
        photos: pendingPhotos.map((p) => ({ ...p })),
      };
      await writeEntry(entry);
      paintMemoryForm();
      await paintEntries();
      toast("这一页已经收好，照片与文字仅保存在本机。");
    }
  } catch (err) {
    toast(err.message);
    if ($("#save-memory")) $("#save-memory").disabled = false;
  }
});

document.addEventListener("click", (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor) return;
  const section = document.getElementById(anchor.hash.slice(1));
  if (!section) return;
  event.preventDefault();
  history.pushState(null, "", anchor.hash);
  section.scrollIntoView({
    behavior: state.quiet ? "instant" : "smooth",
    block: "start",
  });
});
document.addEventListener("keydown", (event) => {
  const t = event.target;
  if (
    t.matches("[data-place]") &&
    (event.key === "Enter" || event.key === " ")
  ) {
    event.preventDefault();
    t.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }
});
$("#detail-dialog").addEventListener("click", (event) => {
  if (event.target === $("#detail-dialog")) {
    const r = $("#detail-dialog").getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      $("#detail-dialog").close();
  }
});
document.addEventListener("pointerdown", (event) => {
  if (
    state.quiet ||
    document.hidden ||
    !event.target.closest("button,a,.hero,[data-place]")
  )
    return;
  const wave = document.createElement("span");
  wave.className = "click-ripple";
  wave.style.left = `${event.clientX}px`;
  wave.style.top = `${event.clientY}px`;
  document.body.append(wave);
  wave.addEventListener("animationend", () => wave.remove(), { once: true });
});
const heroObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) =>
      entry.target.classList.toggle("offscreen", !entry.isIntersecting),
    ),
  { threshold: 0.05 },
);
document
  .querySelectorAll(".hero,.night-section,.map-section")
  .forEach((el) => heroObserver.observe(el));
let pointerFrame;
$(".hero").addEventListener("pointermove", (event) => {
  if (state.quiet || event.pointerType !== "mouse" || pointerFrame) return;
  pointerFrame = requestAnimationFrame(() => {
    const x = (event.clientX / innerWidth - 0.5) * 8;
    $(".hero").style.setProperty("--parallax", `${x}px`);
    pointerFrame = null;
  });
});
const navObserver = new IntersectionObserver(
  (entries) => {
    for (const item of entries)
      if (item.isIntersecting)
        document
          .querySelectorAll(".desktop-nav a,.mobile-nav a")
          .forEach((a) =>
            a.classList.toggle("current", a.hash === `#${item.target.id}`),
          );
  },
  { rootMargin: "-15% 0px -65% 0px" },
);
document
  .querySelectorAll("main > section[id]")
  .forEach((s) => navObserver.observe(s));
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("./sw.js")
    .catch(() => toast("离线缓存暂未启用；在线功能可正常使用。"));
}
