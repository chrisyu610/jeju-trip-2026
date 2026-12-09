(function () {
  const root = document.getElementById("app");
  const placeIds = window.NAVER_PLACE_IDS || {};

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const naver = (q) => {
    const id = placeIds[q];
    return id
      ? "https://map.naver.com/p/entry/place/" + id
      : "https://map.naver.com/p/search/" + encodeURIComponent(q);
  };
  const google = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const kakao = (q) => "https://map.kakao.com/link/search/" + encodeURIComponent(q);

  function mapButtons(ko) {
    if (!ko) return "";
    return `<div class="btns small">
      <a class="btn naver" href="${naver(ko)}" target="_blank" rel="noopener">Naver</a>
      <a class="btn kakao" href="${kakao(ko)}" target="_blank" rel="noopener">Kakao</a>
      <a class="btn google" href="${google(ko)}" target="_blank" rel="noopener">Google</a>
      <button class="btn copy" type="button" data-copy="${esc(ko)}">複製</button>
    </div>`;
  }

  const days = [
    {
      id: 1,
      date: "12/5 六",
      title: "機場 → 西海岸 → 入住",
      tip: "涯月 → 西歸浦長車段若急：加油站便利商店，或直接開到飯店。",
      stops: [
        { place: "落地／取車前", toilet: "濟州機場各樓層", clean: "評價偏高；3 樓出發區受獎。推測入境／國內線區也維護較好", ko: "제주국제공항" },
        { place: "梨湖테우", toilet: "이호테우해변(상황실1층) 公廁，常開", clean: "公共登記有；乾淨度評論較少，短停備用即可", ko: "이호테우해변" },
        { place: "漢潭／郭支", toilet: "停車場旁／綜合狀況室；漢潭公園另有公廁", clean: "訪客常標「廁所偏乾淨／便利」；冬天人少通常較好", ko: "곽지해수욕장 공영주차장" },
        { place: "恩惠鮑魚／姐妹麵", toilet: "店內", clean: "餐廳級，通常優於海邊公廁", ko: "애월은혜전복" },
        { place: "家的紀錄／雪綠（若去）", toilet: "店內／園區", clean: "推測尚可；雪綠屬大型觀光設施", ko: "집의기록상점" },
        { place: "入住後", toilet: "Grand Sumorum", clean: "最穩", ko: "더그랜드섬오름" }
      ]
    },
    {
      id: 2,
      date: "12/6 日",
      title: "西歸浦東段 → 表善 → 偶來",
      tip: "晴天優先（외돌개→正房→쇠소깍→表善）：每站入口先上一次。",
      stops: [
        { place: "외돌개", toilet: "停車場／景點公廁", clean: "有；乾淨度評論少。久停前可先回飯店", ko: "외돌개" },
        { place: "正房瀑布", toilet: "정방폭포화장실（景點內）", clean: "官方有公廁。公營景點曾偏舊、後有整修——推測現況中上，人潮大時變差", ko: "정방폭포" },
        { place: "쇠소깍", toilet: "안내소、던킨 앞 等（停車場附近）", clean: "有多處；乾淨度評論少，短停夠用", ko: "쇠소깍 공영주차장" },
        { place: "永木家（表善）", toilet: "店內", clean: "優先用餐店", ko: "영목이네 표선" },
        { place: "柱狀節理帶（備選）", toilet: "주상절리대화장실", clean: "有；整潔尚可、廁所曾是弱項", ko: "중문대포해안 주상절리대" },
        { place: "橘花／雪綠／Camellia", toilet: "店內／園區", clean: "推測優於露天公廁", ko: "카페 귤꽃다락" },
        { place: "偶來市場", toilet: "市場內公廁", clean: "有；市場波動大，推測偏一般。可先用停車場周邊或用餐店", ko: "서귀포매일올레시장공영주차장" },
        { place: "天地淵", toilet: "매표소／주차장 廁所", clean: "有評論寫入口附近乾淨；入場前先上", ko: "천지연폭포" }
      ]
    },
    {
      id: 3,
      date: "12/7 一",
      title: "Aqua Planet → 五日市場 → 蓮洞",
      tip: "長程上車前（往城山／五日市場）在飯店或餐廳先清一次。",
      stops: [
        { place: "退房前", toilet: "Sumorum", clean: "必用", ko: "더그랜드섬오름" },
        { place: "Aqua Planet", toilet: "館內多處；入口、美食街／Dunkin；幼兒設施常見", clean: "親子後記多說方便；人多會排隊——入場前、表演排隊前先上", ko: "아쿠아플라넷 제주" },
        { place: "五日市場", toilet: "場內多處（A–E、P3／8 號停車場旁）", clean: "有；推測乾淨度落差大。優先停車場旁", ko: "제주민속오일장" },
        { place: "龍頭岩（可選）", toilet: "용담공원(용두암주차장) 公廁", clean: "有；短停夠用，乾淨度評論少", ko: "용두암공영주차장" },
        { place: "熟成道／Elin", toilet: "飯店或餐廳", clean: "最穩；停飯店走路", ko: "엘린호텔" }
      ]
    },
    {
      id: 4,
      date: "12/8 二",
      title: "貝果 → 萬丈窟 → 城山",
      tip: "進萬丈窟前先上；城山看海女／起爬前再上——洞內與登頂途中當沒廁所。",
      stops: [
        { place: "偶來麵館（已吃）", toilet: "店內", clean: "出發前用過即可", ko: "올래국수" },
        { place: "倫敦貝果／Audrang", toilet: "店內", clean: "店內通常可接受；進萬丈窟前再上一次", ko: "런던베이글뮤지엄 제주" },
        { place: "萬丈窟", toilet: "入口／遊客中心公廁", clean: "進洞前務必先上——公開段約 1 km，當作途中沒有最安全", ko: "만장굴" },
        { place: "城山日出峰", toilet: "入口／起登點公廁；途中說法不一", clean: "看海女／起爬前一定先上——當作途中沒有最安全", ko: "성산일출봉" },
        { place: "月汀里（可選）", toilet: "월정해수욕장 공중화장실（常開）", clean: "有；海邊公廁水準", ko: "월정리해수욕장" },
        { place: "咸德／犀牛峰（可選）", toilet: "綜合支援中心／海灘公廁", clean: "設施集中較好找；推測中等", ko: "함덕해수욕장" },
        { place: "本迪（金寧）", toilet: "店內", clean: "晚餐用店內；開回市區前再上一次", ko: "벵디 김녕" }
      ]
    },
    {
      id: 5,
      date: "12/9 三",
      title: "市區 → 還車／機場",
      tip: "12/9 改排：先徐女婿再東門；上機前楊氏家或機場再上一次；機場 3 樓出發區評價最高。",
      stops: [
        { place: "徐女婿／Elin", toilet: "店內或 Elin", clean: "優先", ko: "엘린호텔" },
        { place: "東門市場／Avebe（下午）", toilet: "市場公廁；烘焙店／咖啡可能有", clean: "市場波動大；Avebe 若准用客人廁較穩", ko: "동문재래시장 공영주차장" },
        { place: "中央地下街（아꼬미／톡톡톡바르고）", toilet: "商街內公廁／休息區旁", clean: "遊記寫乾淨；推測尚可", ko: "제주중앙지하상가" },
        { place: "道頭峰（可選）", toilet: "도두봉공원 公廁（常開、有尿布台）", clean: "Naver 有少量「廁所乾淨」；推測尚可。上山前先用", ko: "도두봉" },
        { place: "楊氏家", toilet: "店內", clean: "上機前最後一站", ko: "양씨네 제주전복칼국수" },
        { place: "還車／機場", toilet: "機場廁所", clean: "回程安全網；3 樓出發區評價最高", ko: "제주국제공항" }
      ]
    }
  ];

  function stopCard(s) {
    return `<li class="stop">
      <div class="card">
        <h3>${esc(s.place)}</h3>
        <p class="note"><strong>廁所：</strong>${esc(s.toilet)}</p>
        <p class="note"><strong>乾淨：</strong>${esc(s.clean)}</p>
        ${mapButtons(s.ko)}
      </div>
    </li>`;
  }

  function daySection(d) {
    return `<section class="day" id="day${d.id}" hidden>
      <header class="day-head">
        <p class="eyebrow">Day ${d.id}｜${esc(d.date)}</p>
        <h2>${esc(d.title)}</h2>
        ${d.tip ? `<p class="summary">${esc(d.tip)}</p>` : ""}
      </header>
      <ol class="timeline toilet-list">${d.stops.map(stopCard).join("")}</ol>
      <div class="btns"><a class="btn order" href="index.html#d${d.id}">回 Day ${d.id} 行程</a></div>
    </section>`;
  }

  const hashDay = parseInt((location.hash.match(/^#d(\d)$/) || [])[1], 10);
  let current = Number.isInteger(hashDay) && hashDay >= 1 && hashDay <= 5 ? hashDay : 1;

  root.innerHTML = `
    <header class="hero">
      <p class="back"><a href="index.html">← 回行程</a></p>
      <h1>廁所備忘</h1>
      <p>下車先上・長程前清一次・沒把握改餐廳／加油站</p>
      <p class="hero-tools">
        <a href="order.html">點單建議</a>
        <a href="fuel.html">加油指南</a>
      </p>
    </header>

    <nav class="tabs">
      ${days.map((d) => `<button type="button" data-day="${d.id}">D${d.id}<small>${esc(d.date)}</small></button>`).join("")}
    </nav>

    <main class="order-main">
      <article class="card order-card tip">
        <p class="eyebrow">焦慮時優先</p>
        <h2>最穩的四類</h2>
        <ol class="fuel-steps">
          <li><strong>飯店</strong>（Sumorum／Elin）— 出發前、回房後</li>
          <li><strong>付費票景點</strong>（正房、天地淵、城山、Aqua Planet、Snoopy）— 入口／票口</li>
          <li><strong>用餐店</strong> — 消費後用店內</li>
          <li><strong>濟州機場</strong> — 3 樓出發區常被稱乾淨</li>
        </ol>
        <p class="note">隨身：面紙、濕紙巾、乾洗手。乾淨度會變，以現場為準。</p>
      </article>

      ${days.map(daySection).join("")}

      <article class="card order-card" id="find">
        <p class="eyebrow">現場急用</p>
        <h2>查公廁地圖</h2>
        <div class="btns">
          <a class="btn naver" href="https://map.naver.com/p/search/%EA%B3%B5%EC%A4%91%ED%99%94%EC%9E%A5%EC%8B%A4" target="_blank" rel="noopener">Naver 공중화장실</a>
          <a class="btn kakao" href="https://map.kakao.com/link/search/%EA%B3%B5%EC%A4%91%ED%99%94%EC%9E%A5%EC%8B%A4" target="_blank" rel="noopener">Kakao 공중화장실</a>
          <a class="btn link" href="https://www.toilet.go.kr/" target="_blank" rel="noopener">toilet.go.kr</a>
          <a class="btn google" href="https://life.mustarddata.com/public-restroom/jeju/" target="_blank" rel="noopener">濟州公廁彙整</a>
        </div>
      </article>
    </main>
    <footer>依行程停點整理；不含私人訂位資料。現場看板為準。</footer>`;

  function show(id) {
    current = id;
    root.querySelectorAll("main > .day").forEach((s) => (s.hidden = s.id !== "day" + id));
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
