const grid = document.getElementById("grid"),
  search = document.getElementById("search"),
  store = document.getElementById("store"),
  chips = document.getElementById("chips"),
  count = document.getElementById("count"),
  //   toast = document.getElementById("toast"),
  empty = document.getElementById("empty");
let category = "All",
  wish = JSON.parse(localStorage.getItem("fmp-wish") || "[]"),
  compare = [];
const cats = ["All", ...new Set(products.map((p) => p.category))];
const money = (n) => Number(n).toLocaleString("en-IN");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function renderChips() {
  chips.innerHTML = cats
    .map(
      (c) =>
        `<button class="chip ${c === category ? "active" : ""}" onclick="setCat('${esc(c)}')">${esc(c)}</button>`,
    )
    .join("");
}
function setCat(c) {
  category = c;
  renderChips();
  render();
}
function list() {
  let q = search.value.toLowerCase().trim(),
    a = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (store.value === "All stores" || p.store === store.value) &&
        `${p.name} ${p.category} ${p.store}`.toLowerCase().includes(q),
    );
  return a;
}
function render() {
  let a = list();
  count.textContent = `${a.length} picks`;
  empty.hidden = a.length > 0;
  grid.innerHTML = a
    .map(
      (p) =>
        `<article class="product">
    <div class="pimg"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy">
        <button class="heart ${wish.includes(p.id) ? " saved" : ""}"
            onclick="toggleWish(${p.id})">${wish.includes(p.id) ? "♥" : "♡"}</button>
            </div>
    <div class="pbody"><span class="store">${esc(p.store)}</span>
        <h3>${esc(p.name)}</h3>
        <div><a class="shop-button"
           href="${p.affiliateLink}"
           target="_blank"
           rel="nofollow sponsored noopener">
          Shop Now →
        </a></div>
    </div>
</article>`,
    )
    .join("");
}

// function notify(s) {
//   toast.textContent = s;
//   toast.classList.add("show");
//   clearTimeout(window.t);
//   window.t = setTimeout(() => toast.classList.remove("show"), 1700);
// }
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id];
  localStorage.setItem("fmp-wish", JSON.stringify(wish));
  document.getElementById("wishCount").textContent = wish.length;
  render();
  //   notify(wish.includes(id) ? "Saved to wishlist" : "Removed from wishlist");
}

function openWish() {
  let box = document.getElementById("wishItems"),
    a = products.filter((p) => wish.includes(p.id));
  box.innerHTML = a.length
    ? a
        .map(
          (p) =>
            `<div class="saved"><img src="${p.image}" alt=""><div><h4>${esc(p.name)}</h4><p>₹${money(p.price)}</p><a href="${p.affiliateLink}" target="_blank" rel="nofollow sponsored noopener">Shop ↗</a></div></div>`,
        )
        .join("")
    : "<p>No saved picks yet. Tap ♡ on any product.</p>";
  document.getElementById("drawer").classList.add("open");
}

// function surprise() {
//   let p = products[Math.floor(Math.random() * products.length)];
//   search.value = p.name.split(" ")[0];
//   category = "All";
//   renderChips();
//   render();
//   document.getElementById("discover").scrollIntoView({ behavior: "smooth" });
//   notify(`We picked: ${p.name}`);
// }

// function compareNow() {
//   if (!compare.length) return notify("Select products using + Compare");
//   alert(
//     "Comparison shortlist:\n\n" +
//       compare
//         .map((id, i) => `${i + 1}. ${products.find((p) => p.id === id).name}`)
//         .join("\n"),
//   );
// }

function quiz(v) {
  let a = products.filter((p) => p.vibe.includes(v)),
    p = a[Math.floor(Math.random() * a.length)] || products[0];
  document.getElementById("quizResult").innerHTML =
    `<div class="result"><b>Your pick: ${esc(p.name)}</b><br>₹${money(p.price)} · ${p.store} · ${p.discount}% off<br><br><a class="shop" href="${p.affiliateLink}" target="_blank" rel="nofollow sponsored noopener">See the pick ↗</a></div>`;
}
// function trending() {
//   let a = products.filter((p) => p.trending).slice(0, 3),
//     e = ["👜", "👟", "🎧"];
//   document.getElementById("trendingGrid").innerHTML = a
//     .map(
//       (p, i) =>
//         `<div class="trend"><span class="emoji">${e[i]}</span><small>${p.category} · ${p.store}</small><h3>${esc(p.name)}</h3></div>`,
//     )
//     .join("");
// }
const icons = {
  Fashion: "👕",
  Footwear: "👟",
  Accessories: "👜",
  Tech: "🎧",
  Beauty: "✨",
};

search.oninput = render;
store.onchange = render;
document.getElementById("wishlistBtn").onclick = openWish;
document.getElementById("closeDrawer").onclick = () =>
  document.getElementById("drawer").classList.remove("open");

// document.getElementById("surprise").onclick = surprise;
// document.getElementById("compare").onclick = compareNow;

document.getElementById("quizBtn").onclick = () =>
  document.getElementById("modal").classList.add("open");
document.getElementById("closeModal").onclick = () =>
  document.getElementById("modal").classList.remove("open");
document
  .querySelectorAll("[data-vibe]")
  .forEach((b) => (b.onclick = () => quiz(b.dataset.vibe)));
document
  .querySelectorAll("[data-scroll]")
  .forEach(
    (b) =>
      (b.onclick = () =>
        document
          .getElementById(b.dataset.scroll)
          .scrollIntoView({ behavior: "smooth" })),
  );
document.getElementById("wishCount").textContent = wish.length;
renderChips();
render();
// trending();
