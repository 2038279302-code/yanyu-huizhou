let dbPromise;
export function database() {
  return (dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open("huizhou-memories", 1);
    req.onupgradeneeded = () =>
      req.result.createObjectStore("entries", { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () =>
      reject(Error("当前浏览器无法打开本地相册，请检查存储权限。"));
    req.onblocked = () => reject(Error("请关闭其他旧版相册页面后重试。"));
  }));
}
export async function allEntries() {
  const db = await database();
  return new Promise((resolve, reject) => {
    const r = db.transaction("entries").objectStore("entries").getAll();
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
export async function writeEntry(entry) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("entries", "readwrite");
    tx.objectStore("entries").put(entry);
    tx.oncomplete = resolve;
    tx.onerror = () =>
      reject(Error("记录未能保存，可能是设备空间不足。请先备份或释放空间。"));
    tx.onabort = () => reject(Error("保存中断，请重试。"));
  });
}
export async function deleteEntry(id) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("entries", "readwrite");
    tx.objectStore("entries").delete(id);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
export async function replaceEntries(entries) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("entries", "readwrite"),
      store = tx.objectStore("entries");
    store.clear();
    entries.forEach((e) => store.put(e));
    tx.oncomplete = resolve;
    tx.onerror = () => reject(Error("导入失败，原有相册已回滚。"));
    tx.onabort = () => reject(Error("导入事务中断，原有相册保持不变。"));
  });
}
export async function compressPhoto(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type))
    throw Error("请选择 JPG、PNG 或 WebP 照片。");
  if (file.size > 20 * 1024 * 1024)
    throw Error("单张照片请控制在 20 MB 以内。");
  const img = await createImageBitmap(file);
  try {
    const ratio = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.width * ratio));
    c.height = Math.max(1, Math.round(img.height * ratio));
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.82));
    if (!blob) throw Error("照片压缩失败，请换一张照片重试。");
    return { id: crypto.randomUUID(), blob, caption: "", name: file.name };
  } finally {
    img.close();
  }
}
export const blobToData = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
export async function backup(state) {
  const entries = await allEntries();
  return {
    format: "huizhou-journey",
    version: 1,
    exportedAt: new Date().toISOString(),
    state,
    entries: await Promise.all(
      entries.map(async (e) => ({
        ...e,
        photos: await Promise.all(
          e.photos.map(async (p) => ({
            ...p,
            blob: undefined,
            data: await blobToData(p.blob),
          })),
        ),
      })),
    ),
  };
}
export async function decodeBackup(file) {
  if (file.size > 60 * 1024 * 1024)
    throw Error("备份超过 60 MB，请分批保留较少照片后重试。");
  let b;
  try {
    b = JSON.parse(await file.text());
  } catch {
    throw Error("这不是有效的 JSON 备份文件。");
  }
  if (
    b.format !== "huizhou-journey" ||
    b.version !== 1 ||
    !Array.isArray(b.entries) ||
    b.entries.length > 1000
  )
    throw Error("无法识别备份格式或版本。");
  const ids = new Set();
  for (const e of b.entries) {
    if (
      typeof e.id !== "string" ||
      ids.has(e.id) ||
      ![1, 2, 3].includes(e.day) ||
      !Array.isArray(e.photos) ||
      e.photos.length > 12
    )
      throw Error("日记或照片信息不完整。");
    ids.add(e.id);
    for (const k of [
      "nickname",
      "place",
      "food",
      "favoriteView",
      "fun",
      "quote",
      "body",
      "node",
    ])
      if (e[k] !== undefined && typeof e[k] !== "string")
        throw Error("日记字段格式无效。");
    for (const p of e.photos) {
      if (
        typeof p.data !== "string" ||
        !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.data) ||
        p.data.length > 5e6 ||
        typeof p.caption !== "string" ||
        typeof p.id !== "string"
      )
        throw Error("备份中存在无效照片。");
      const raw = atob(p.data.split(",")[1]);
      p.blob = new Blob([Uint8Array.from(raw, (c) => c.charCodeAt(0))], {
        type: p.data.split(";")[0].slice(5),
      });
      await createImageBitmap(p.blob)
        .then((i) => i.close())
        .catch(() => {
          throw Error("备份中的照片无法读取。");
        });
      delete p.data;
    }
  }
  return b;
}
