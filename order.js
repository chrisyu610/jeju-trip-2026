(function () {
  const orders = window.ORDERS || [];
  const root = document.getElementById("app");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function meal(o) {
    const rows = (o.items || [])
      .map(
        (it) => `<tr>
        <td class="dish">${esc(it.name)}</td>
        <td class="num">${esc(it.qty)}</td>
        <td class="num">${esc(it.unit)}</td>
        <td class="num sub">${esc(it.sub)}</td>
      </tr>`
      )
      .join("");
    const links = (o.links || [])
      .map((l) => `<a class="btn link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
      .join("");
    const alts = (o.alts || [])
      .map(
        (a) => `<li class="alt-item"><strong>${esc(a.title)}</strong><span>${esc(a.body)}</span></li>`
      )
      .join("");
    return `<article class="card order-card" id="${esc(o.id)}">
      <p class="eyebrow">${esc(o.day)}</p>
      <h2>${esc(o.name)}</h2>
      ${o.tip ? `<p class="note">${esc(o.tip)}</p>` : ""}
      <p class="label">首選（兩大兩小）</p>
      <div class="price-table-wrap">
        <table class="price-table">
          <thead><tr><th>品項（韓文／中文）</th><th>數量</th><th>單價約</th><th>小計約</th></tr></thead>
          <tbody>${rows}</tbody>
          <tfoot><tr><th colspan="3">合計</th><th class="num">${esc(o.total)}</th></tr></tfoot>
        </table>
      </div>
      ${
        alts
          ? `<details class="alts-block" open><summary>備選點單</summary><ul class="alt-list">${alts}</ul></details>`
          : ""
      }
      <div class="btns">${links}</div>
    </article>`;
  }

  root.innerHTML = `
    <header class="hero">
      <p class="back"><a href="index.html">← 回行程</a></p>
      <h1>兩大兩小點單</h1>
      <p>菜名含中文；每家有首選＋備選。按鈕可開對價頁（現場看板為準）</p>
    </header>
    <nav class="order-toc">
      ${orders
        .map((o) => `<a href="#${esc(o.id)}">${esc(o.day.replace(/｜.*/, ""))}<small>${esc(o.name)}</small></a>`)
        .join("")}
    </nav>
    <main class="order-main">${orders.map(meal).join("")}</main>
    <footer>單價多為 2025–2026 公開資料，以現場菜單為準；飲料另計。</footer>`;

  const hash = location.hash.slice(1);
  if (hash) {
    const el = document.getElementById(hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }
})();
