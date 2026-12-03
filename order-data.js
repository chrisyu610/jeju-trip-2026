// 兩大兩小點單：分項列價 → 合計；links 可點進外部對價頁
window.ORDERS = [
  {
    id: "d1-eggdrop",
    day: "D1 早｜12/5",
    name: "에그드랍 機場店",
    tip: "落地早餐；可加해시브라운。機場限定蛋塔另算。",
    items: [
      { name: "토스트／샌드위치（單品約 4,900–6,200）", qty: "×4", unit: "5,000–6,500", sub: "20,000–26,000" }
    ],
    total: "20,000–26,000",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1070951385" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=ylpTxbKPnlJo" },
      { label: "官網菜單", url: "https://eggdrop.com/menu" }
    ]
  },
  {
    id: "d1-eunhye",
    day: "D1 午｜12/5",
    name: "애월은혜전복（恩惠鮑魚）",
    tip: "大人烤鮑＋石鍋飯；小孩各一碗粥。桌常有／可加고등어구이。",
    items: [
      { name: "전복구이(소) 烤鮑魚（小）", qty: "×1", unit: "25,000", sub: "25,000" },
      { name: "전복돌솥밥 鮑魚石鍋飯", qty: "×1", unit: "17,000", sub: "17,000" },
      { name: "전복죽 鮑魚粥", qty: "×2", unit: "15,000", sub: "30,000" }
    ],
    total: "72,000",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/38704266" },
      { label: "菜單彙整", url: "https://jeju.matjipnote.com/jejusi/eunhye-jeonbok-aewol/" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=8dQrQRKO8lHP" }
    ]
  },
  {
    id: "d1-manbok",
    day: "D1 晚｜12/5",
    name: "제주김만복 西歸浦店",
    tip: "可外帶回房；飯捲蘸／蓋오징어무침吃。",
    items: [
      { name: "만복이네김밥", qty: "×4", unit: "8,900", sub: "35,600" },
      { name: "오징어무침", qty: "×2", unit: "6,500", sub: "13,000" }
    ],
    total: "48,600",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/63045505" },
      { label: "Eatbob 菜單", url: "https://eatbob.com/p/2185536" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=9mUmHn3mdo8U" }
    ]
  },
  {
    id: "d2-yeongmok",
    day: "D2 午｜12/6",
    name: "영목이네 表善店",
    tip: "店員剔刺；不必再加整套貴價구이＋조림。",
    items: [
      { name: "순살갈치조림&통갈치구이 세트（3–4인）", qty: "×1", unit: "123,000", sub: "123,000" }
    ],
    total: "123,000",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1177023049" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=euTEbUDeZdFn" }
    ]
  },
  {
    id: "d2-olle",
    day: "D2 晚｜12/6",
    name: "偶來市場組合（現金）",
    tip: "매일통닭 建議先電話訂마농。小孩若怕辣，김밥選기본。",
    items: [
      { name: "매일통닭 마농 한마리", qty: "×1", unit: "22,000", sub: "22,000" },
      { name: "다정이네 김밥（混搭）", qty: "×4", unit: "4,500–5,500", sub: "18,000–22,000" },
      { name: "할머니떡집 오메기떡／감귤모찌", qty: "×1", unit: "5,000", sub: "5,000" },
      { name: "（可選）양념닭강정(중)", qty: "×1", unit: "12,000", sub: "12,000" }
    ],
    total: "45,000–49,000（不含可選강정）",
    links: [
      { label: "매일통닭 Naver", url: "https://map.naver.com/p/search/%EB%A7%A4%EC%9D%BC%ED%86%B5%EB%8B%AD%20%EC%84%9C%EA%B7%80%ED%8F%AC" },
      { label: "다정이네", url: "https://www.diningcode.com/profile.php?rid=jiS9adGROQBi" },
      { label: "할머니떡집", url: "https://www.diningcode.com/profile.php?rid=F4xHZp6lTePW" },
      { label: "市場停車", url: "https://map.naver.com/p/entry/place/17043242" }
    ]
  },
  {
    id: "d3-oiljang",
    day: "D3 午｜12/7",
    name: "五日市場小吃（現金）",
    tip: "邊走邊吃分食即可，不要硬點正餐。",
    items: [
      { name: "호떡／순대／떡볶이 等", qty: "分食", unit: "—", sub: "30,000–40,000" }
    ],
    total: "30,000–40,000",
    links: [
      { label: "Naver 地圖", url: "https://map.naver.com/p/entry/place/13224752" }
    ]
  },
  {
    id: "d3-sukseong",
    day: "D3 晚｜12/7",
    name: "숙성도 本店（已訂）",
    tip: "進門先點限量뼈등심。想多吃再加第二份（＋39,000）。",
    items: [
      { name: "960 숙성 뼈등심", qty: "×1", unit: "39,000", sub: "39,000" },
      { name: "720 숙성 삼겹살", qty: "×2", unit: "23,000", sub: "46,000" },
      { name: "갈치속젓볶음밥", qty: "×1", unit: "8,000", sub: "8,000" },
      { name: "된장술밥（어린이 안맵게）或冷麵", qty: "×1", unit: "9,000", sub: "9,000" }
    ],
    total: "102,000（加飲料／多肉約 12–14 萬）",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1249805999" },
      { label: "菜單彙整", url: "https://xn--299ayyj02d.com/%EB%A7%A4%EC%9E%A5/%EC%88%99%EC%84%B1%EB%8F%84-%EC%A0%9C%EC%A3%BC%EB%B3%B8%EC%A0%90" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=ax5XxH7fRRkQ" }
    ]
  },
  {
    id: "d4-bagel",
    day: "D4 早｜12/8",
    name: "런던베이글뮤지엄",
    tip: "早到少排隊。也可改브릭레인 샌드위치×2＋베이글×2。",
    items: [
      { name: "베이글（플레인／감자치즈 等）", qty: "×4", unit: "3,800–5,500", sub: "15,200–22,000" },
      { name: "쪽파 갈릭 크림치즈", qty: "×1～2", unit: "6,000–8,000", sub: "6,000–16,000" }
    ],
    total: "40,000–55,000",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1422544447" },
      { label: "菜單整理", url: "https://redapple1052.tistory.com/entry/%EC%A0%9C%EC%A3%BC%EB%8F%84-%EB%9F%B0%EB%8D%98%EB%B2%A0%EC%9D%B4%EA%B8%80%EB%AE%A4%EC%A7%80%EC%97%84-%EC%A0%9C%EC%A3%BC-%EB%B0%A9%EB%AC%B8%ED%9B%84%EA%B8%B0-%EB%A9%94%EB%89%B4-%EC%9B%A8%EC%9D%B4%ED%8C%85-%EC%A3%BC%EC%B0%A8-%ED%8C%81" }
    ]
  },
  {
    id: "d4-ojo",
    day: "D4 午｜12/8",
    name: "오조해녀의집",
    tip: "小孩友善；想加海味再點소라一盤分食。",
    items: [
      { name: "전복죽", qty: "×4", unit: "12,000", sub: "48,000" },
      { name: "（可選）소라", qty: "×1", unit: "12,000", sub: "12,000" }
    ],
    total: "48,000（含소라 → 60,000）",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/11609038" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=3efAfsCPJuD8" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/272942" }
    ]
  },
  {
    id: "d4-bengdi",
    day: "D4 晚｜12/8",
    name: "벵디",
    tip: "돌문어偏辣 → 小孩點치즈돈가스或전복죽。",
    items: [
      { name: "돌문어덮밥", qty: "×1", unit: "18,000", sub: "18,000" },
      { name: "뿔소라톳덮밥", qty: "×1", unit: "16,000", sub: "16,000" },
      { name: "치즈돈가스", qty: "×2", unit: "16,000", sub: "32,000" }
    ],
    total: "66,000",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/36176385" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=73VwfOhuUH1t" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/369055" }
    ]
  },
  {
    id: "d5-avebe",
    day: "D5 早｜12/9",
    name: "아베베 베이커리",
    tip: "可再加 1～2 種當伴手／路上吃。",
    items: [
      { name: "우도 땅콩 크림 도너츠", qty: "×4", unit: "3,300", sub: "13,200" }
    ],
    total: "13,200",
    links: [
      { label: "Naver 搜尋", url: "https://map.naver.com/p/search/%EC%95%84%EB%B2%A0%EB%B2%A0%20%EB%B2%A0%EC%9D%B4%EC%BB%A4%EB%A6%AC%20%EC%A0%9C%EC%A3%BC" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/1217632" }
    ]
  },
  {
    id: "d5-seoseobang",
    day: "D5 午｜12/9",
    name: "서서방숯불닭갈비",
    tip: "選양념不要매운；停 Elin 走路。",
    items: [
      { name: "모자반 숙성 숯불닭갈비（양념）約 600–900g", qty: "—", unit: "—", sub: "48,000–58,000" },
      { name: "비빔막국수 或 물막국수", qty: "×2", unit: "7,000", sub: "14,000" }
    ],
    total: "62,000–72,000（寬估 55,000–75,000）",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1979345055" },
      { label: "Polle 메뉴", url: "https://polle.com/place/4pRzFv/%EC%84%9C%EC%84%9C%EB%B0%A9%20%EC%88%AF%EB%B6%88%EB%8B%AD%EA%B0%88%EB%B9%84" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=qaLElxtjlzN7" }
    ]
  },
  {
    id: "d5-yangssi",
    day: "D5 晚｜12/9",
    name: "양씨네 제주전복칼국수",
    tip: "星期三是否營業請先電話；不行改숙성도或機場에그드랍。",
    items: [
      { name: "전복칼국수", qty: "×4", unit: "11,000", sub: "44,000" }
    ],
    total: "44,000",
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1497347671" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=aoHTPnkaoJKL" },
      { label: "Hongsi", url: "https://hongsi.io/place/p/9f5c75b5-6473-434e-b79f-125eaf6c8e8c" }
    ]
  }
];
