(function () {
  const trip = window.TRIP;
  const root = document.getElementById("app");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const placeIds = window.NAVER_PLACE_IDS || {};
  const naver = (q) => {
    const id = placeIds[q];
    return id
      ? "https://map.naver.com/p/entry/place/" + id
      : "https://map.naver.com/p/search/" + encodeURIComponent(q);
  };
  const google = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const kakao = (q) => "https://map.kakao.com/link/search/" + encodeURIComponent(q);

  function mapButtons(ko, small) {
    if (!ko) return "";
    const cls = small ? "btns small" : "btns";
    return `<div class="${cls}">
      <a class="btn naver" href="${naver(ko)}" target="_blank" rel="noopener">Naver</a>
      <a class="btn kakao" href="${kakao(ko)}" target="_blank" rel="noopener">Kakao</a>
      <a class="btn google" href="${google(ko)}" target="_blank" rel="noopener">Google</a>
      <button class="btn copy" type="button" data-copy="${esc(ko)}">複製</button>
    </div>`;
  }

  function item(it) {
    const facts = [
      it.ticket ? `<div><dt>門票</dt><dd>${esc(it.ticket)}</dd></div>` : "",
      it.park ? `<div><dt>停車</dt><dd>${esc(it.park)}</dd></div>` : ""
    ].join("");
    const alts = (it.alts || [])
      .map((a) => {
        const orderBtn = a.order
          ? `<a class="btn order" href="order.html#${esc(a.order)}">點單</a>`
          : "";
        return `<li><span>${esc(a.name)}</span>${mapButtons(a.ko, true)}${orderBtn}</li>`;
      })
      .join("");
    return `<li class="stop">
      <time>${esc(it.t)}</time>
      <div class="card">
        <h3>${esc(it.name)}</h3>
        ${it.ko ? `<p class="ko">${esc(it.ko)}</p>` : ""}
        ${it.note ? `<p class="note">${esc(it.note)}</p>` : ""}
        ${facts ? `<dl>${facts}</dl>` : ""}
        ${mapButtons(it.ko)}
        ${
          it.order || it.fuel
            ? `<div class="btns">${
                it.order ? `<a class="btn order" href="order.html#${esc(it.order)}">點單建議 →</a>` : ""
              }${it.fuel ? `<a class="btn order" href="fuel.html">加油指南 →</a>` : ""}</div>`
            : ""
        }
        ${alts ? `<details><summary>雨天／備選</summary><ul class="alts">${alts}</ul></details>` : ""}
      </div>
    </li>`;
  }

  function day(d) {
    return `<section class="day" id="day${d.id}" ${d.id === current ? "" : "hidden"}>
      <header class="day-head">
        <p class="eyebrow">Day ${d.id}｜${esc(d.date)}</p>
        <h2>${esc(d.title)}</h2>
        <p class="summary">${esc(d.summary)}</p>
        <p class="weather">☂ ${esc(d.weather)}</p>
      </header>
      <ol class="timeline">${d.items.map(item).join("")}</ol>
    </section>`;
  }

  function info() {
    const logistics = (trip.logistics || [])
      .map((row) => `<div><dt>${esc(row.label)}</dt><dd>${esc(row.value)}</dd></div>`)
      .join("");
    return `<section class="day" id="day0" ${current === 0 ? "" : "hidden"}>
      <header class="day-head"><p class="eyebrow">實用資訊</p><h2>航班、飯店與緊急聯絡</h2></header>
      ${logistics ? `<div class="card tip"><h3>航班與住宿</h3><dl class="logistics">${logistics}</dl></div>` : ""}
      ${trip.tips.map((t) => `<div class="card tip"><h3>${esc(t.title)}</h3><p class="note">${esc(t.body)}</p></div>`).join("")}
      <div class="card tip"><h3>緊急電話</h3><ul class="phones">
        ${trip.emergency.map((e) => `<li><span>${esc(e.label)}</span><a href="tel:${e.value.replace(/-/g, "")}">${esc(e.value)}</a></li>`).join("")}
      </ul></div>
    </section>`;
  }

  const hashDay = parseInt((location.hash.match(/^#d(\d)$/) || [])[1], 10);
  let current = Number.isInteger(hashDay) ? hashDay : 1;

  root.innerHTML = `
    <header class="hero">
      <h1>${esc(trip.title)}</h1>
      <p>${esc(trip.dates)}・真航空 LJ942／LJ941・點「Naver」或「Kakao」導航</p>
      <p class="hero-tools">
        <a href="order.html">點單建議</a>
        <a href="fuel.html">加油指南</a>
        <a href="toilet.html">廁所備忘</a>
      </p>
    </header>
    <nav class="tabs">
      ${trip.days.map((d) => `<button type="button" data-day="${d.id}">D${d.id}<small>${esc(d.date)}</small></button>`).join("")}
      <button type="button" data-day="0">資訊<small>航班・現金</small></button>
    </nav>
    <nav class="tools">
      <a class="tab-link" href="order.html">點單<small>分項估價</small></a>
      <a class="tab-link fuel" href="fuel.html">加油<small>自助步驟</small></a>
      <a class="tab-link toilet" href="toilet.html">廁所<small>停點備忘</small></a>
    </nav>
    <main>${trip.days.map(day).join("")}${info()}</main>
    <footer>營業時間、票價為出發前查詢，以現場為準。</footer>`;

  function show(id) {
    current = id;
    root.querySelectorAll(".day").forEach((s) => (s.hidden = s.id !== "day" + id));
    root.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", Number(b.dataset.day) === id));
    history.replaceState(null, "", "#d" + id);
  }

  root.addEventListener("click", (e) => {
    const tab = e.target.closest(".tabs button");
    if (tab) {
      show(Number(tab.dataset.day));
      window.scrollTo({ top: 0 });
      return;
    }
    const copy = e.target.closest("[data-copy]");
    if (copy) {
      const text = copy.dataset.copy;
      const done = () => {
        copy.textContent = "已複製";
        setTimeout(() => (copy.textContent = "複製"), 1200);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => prompt("複製這段：", text));
      else prompt("複製這段：", text);
    }
  });

  show(current);
})();
