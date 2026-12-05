(function () {
  const orders = window.ORDERS || [];
  const rate = window.KRW_TO_TWD || 0.025;
  const root = document.getElementById("app");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const num = (n) => Number(n).toLocaleString("en-US");
  const parseKrw = (v) => {
    if (v == null || v === "—" || v === "") return null;
    if (typeof v === "number") return { a: v, b: v };
    const s = String(v).replace(/,/g, "").replace(/₩/g, "").trim();
    const m = s.match(/^(\d+)\s*[-–〜~]\s*(\d+)$/);
    if (m) return { a: +m[1], b: +m[2] };
    if (/^\d+$/.test(s)) return { a: +s, b: +s };
    return null;
  };
  const money = (v) => {
    const p = parseKrw(v);
    if (!p) return `<span class="krw">${esc(v == null ? "—" : v)}</span>`;
    const krw = p.a === p.b ? `₩${num(p.a)}` : `₩${num(p.a)}–${num(p.b)}`;
    const twd =
      p.a === p.b
        ? `約 NT$${num(Math.round(p.a * rate))}`
        : `約 NT$${num(Math.round(p.a * rate))}–${num(Math.round(p.b * rate))}`;
    return `<span class="krw">${krw}</span><span class="twd">${twd}</span>`;
  };

  function meal(o) {
    const rows = (o.items || [])
      .map(
        (it) => `<tr>
        <td class="dish">
          <div class="zh">${esc(it.zh || it.name || "")}</div>
          ${it.ko ? `<div class="ko-line">${esc(it.ko)}</div>` : ""}
        </td>
        <td class="num">${esc(it.qty)}</td>
        <td class="num money">${money(it.unit)}</td>
        <td class="num money sub">${money(it.sub)}</td>
      </tr>`
      )
      .join("");
    const links = (o.links || [])
      .map((l) => {
        const label = l.label || "";
        const cls = /^Naver/i.test(label)
          ? "naver"
          : /^Kakao/i.test(label)
            ? "kakao"
            : "link";
        return `<a class="btn ${cls}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
      })
      .join("");
    const alts = (o.alts || [])
      .map((a) => `<li class="alt-item"><strong>${esc(a.title)}</strong><span>${esc(a.body)}</span></li>`)
      .join("");
    const totalNote = o.totalNote ? `<p class="total-note">${esc(o.totalNote)}</p>` : "";
    return `<article class="card order-card" id="${esc(o.id)}">
      <p class="eyebrow">${esc(o.day)}</p>
      <h2>${esc(o.name)}</h2>
      ${o.tip ? `<p class="note">${esc(o.tip)}</p>` : ""}
      <p class="label">首選（兩大兩小）</p>
      <div class="price-table-wrap">
        <table class="price-table">
          <thead><tr><th>品項</th><th>數量</th><th>單價約</th><th>小計約</th></tr></thead>
          <tbody>${rows}</tbody>
          <tfoot><tr><th colspan="3">合計</th><th class="num money">${money(o.total)}</th></tr></tfoot>
        </table>
      </div>
      ${totalNote}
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
      <p class="back"><a href="index.html">← 回行程</a> · <a href="fuel.html">加油指南</a></p>
      <h1>兩大兩小點單</h1>
      <p>中文菜名為主（下方小字韓文對照）；金額附台幣粗估（約 1,000 韓元 ≈ 25 台幣）</p>
    </header>
    <nav class="order-toc">
      ${orders
        .map((o) => `<a href="#${esc(o.id)}">${esc(o.day.replace(/｜.*/, ""))}<small>${esc(o.name)}</small></a>`)
        .join("")}
    </nav>
    <main class="order-main">${orders.map(meal).join("")}</main>
    <footer>單價為 2025–2026 公開資料、以現場為準；台幣僅粗估參考，匯率會變動。</footer>`;

  const hash = location.hash.slice(1);
  if (hash) {
    const el = document.getElementById(hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }
})();
