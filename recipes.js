// Recipe journal. Dishes live in recipes.json: edit that file and push.
// name and link are enough; photo and notes are optional.
const PER_SPREAD = 4;

const book = document.getElementById("book");
let recipes = [];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Share text from the apps mixes words and a URL; keep only the URL.
function findUrl(text) {
  const match = String(text || "").match(/https?:\/\/[^\s，。！？、；：（）【】《》“”"'<>]+/);
  try { return match ? new URL(match[0]).href : ""; } catch { return ""; }
}

async function loadRecipes() {
  const response = await fetch("recipes.json", { cache: "no-cache" });
  if (!response.ok) throw new Error(`recipes.json: ${response.status}`);
  return response.json();
}

/* ---------- pages ---------- */
function photo(src, alt) {
  const frame = el("span", "photo");
  const img = el("img");
  img.src = src;
  img.alt = alt;
  frame.append(img);
  return frame;
}
function backLink(text, href) {
  const link = el("a", "back", `← ${text}`);
  link.href = href;
  return link;
}

function showContents(spread) {
  document.title = "Recipes | Leo Zhang";
  const left = el("section", "page left");
  const right = el("section", "page right");
  left.append(backLink("首页", "index.html"));
  const title = el("h1", "title", "Recipes");
  title.insertAdjacentHTML("beforeend",
    '<svg viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true"><path d="M2 21C80 6 200 1 318 9 210 6 90 12 2 21Z" fill="#c2552d" stroke="#c2552d" stroke-width="2"/></svg>');
  left.append(title);

  const start = spread * PER_SPREAD;
  recipes.slice(start, start + PER_SPREAD).forEach((dish, i) => {
    const link = el("a", `dish ${i % 2 ? "second" : "first"}${dish.photo ? "" : " plain"}`);
    link.href = `#${encodeURIComponent(dish.id)}`;
    const name = el("span", "dish-name", dish.name);
    name.style.setProperty("--chars", dish.name.length); // longer names get smaller writing
    link.append(name);
    if (dish.photo) link.append(photo(dish.photo, ""));
    (i < 2 ? left : right).append(link);
  });
  if (spread > 0) {
    const prev = el("a", "turn prev", "← 上一页");
    prev.href = `#page-${spread}`;
    left.append(prev);
  }
  if (start + PER_SPREAD < recipes.length) {
    const next = el("a", "turn", "下一页 →");
    next.href = `#page-${spread + 2}`;
    right.append(next);
  }
  book.replaceChildren(left, right);
}

function showDish(dish) {
  document.title = `${dish.name} | Recipes`;
  const left = el("section", "page left big");
  const right = el("section", "page right");
  const spread = Math.floor(recipes.indexOf(dish) / PER_SPREAD);
  left.append(backLink("目录", spread ? `#page-${spread + 1}` : "#"));
  if (dish.photo) left.append(photo(dish.photo, dish.name));

  right.append(el("h1", `name${dish.name.length > 5 ? " long" : ""}`, dish.name));
  const url = findUrl(dish.link);
  if (url) {
    const source = el("a", "source", "偷师 ↗");
    source.href = url;
    source.target = "_blank";
    source.rel = "noreferrer";
    right.append(source);
  }
  if (dish.notes) right.append(el("h2", "notes-title", "下次记得"), el("p", "notes", dish.notes));
  book.replaceChildren(left, right);
}

function route() {
  let id = "";
  try { id = decodeURIComponent(location.hash.slice(1)); } catch {}
  const dish = recipes.find((r) => r.id === id);
  if (dish) showDish(dish);
  else {
    const last = Math.max(0, Math.ceil(recipes.length / PER_SPREAD) - 1);
    const page = Number((id.match(/^page-(\d+)$/) || [])[1] || 1) - 1;
    showContents(Math.min(Math.max(page, 0), last));
  }
  scrollTo(0, 0);
}

addEventListener("hashchange", route);

loadRecipes()
  .then((data) => { recipes = data; route(); })
  .catch((error) => {
    console.error(error);
    book.replaceChildren(el("p", "message", "食谱没有加载出来，刷新试试。"));
  });
