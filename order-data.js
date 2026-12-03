// 兩大兩小點單：韓文＋中文、分項列價 → 合計；alts 為備選組合
window.ORDERS = [
  {
    id: "d1-eggdrop",
    day: "D1 早｜12/5",
    name: "에그드랍 機場店（Egg Drop）",
    tip: "落地早餐；可加해시브라운（薯餅）。機場限定蛋塔另算。",
    items: [
      { name: "미스터에그／샌드위치（Mister Egg／吐司三明治）", qty: "×4", unit: "5,000–6,500", sub: "20,000–26,000" }
    ],
    total: "20,000–26,000",
    alts: [
      { title: "備選 A・偏小孩", body: "아메리칸 햄&치즈（美式火腿起司）×4；口味單純、好入口。合計仍約 2.0–2.6 萬。" },
      { title: "備選 B・加點飽足", body: "샌드위치×3＋해시브라운（薯餅）×2；或一人加蛋塔（機場限定，價另計）。" }
    ],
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
    tip: "大人烤鮑＋石鍋飯；小孩各一碗粥。桌常有／可加고등어구이（烤鯖魚）。",
    items: [
      { name: "전복구이(소)（烤鮑魚・小）", qty: "×1", unit: "25,000", sub: "25,000" },
      { name: "전복돌솥밥（鮑魚石鍋飯）", qty: "×1", unit: "17,000", sub: "17,000" },
      { name: "전복죽（鮑魚粥）", qty: "×2", unit: "15,000", sub: "30,000" }
    ],
    total: "72,000",
    alts: [
      { title: "備選 A・全粥友善", body: "전복죽（鮑魚粥）×4；最省事、小孩友善。約 60,000。" },
      { title: "備選 B・想多吃海味", body: "首選組合再加고등어구이（烤鯖魚，桌常送或另點）；文件未載精確加價，以現場為準。" },
      { title: "換店・자매국수（姐妹麵條）", body: "고기국수（豬肉湯麵）×3～4；文件未記載精確單價，見 Naver。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/38704266" },
      { label: "菜單彙整", url: "https://jeju.matjipnote.com/jejusi/eunhye-jeonbok-aewol/" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=8dQrQRKO8lHP" }
    ]
  },
  {
    id: "d1-manbok",
    day: "D1 晚｜12/5",
    name: "제주김만복 西歸浦店（金萬福）",
    tip: "可外帶回房；飯捲蘸／蓋오징어무침（涼拌魷魚）吃。",
    items: [
      { name: "만복이네김밥（萬福紫菜飯捲／含鮑）", qty: "×4", unit: "8,900", sub: "35,600" },
      { name: "오징어무침（涼拌魷魚）", qty: "×2", unit: "6,500", sub: "13,000" }
    ],
    total: "48,600",
    alts: [
      { title: "備選 A・少點小菜", body: "김밥×4＋오징어무침×1；約 42,100，適合遊完較累、胃口普通。" },
      { title: "備選 B・多買當宵夜", body: "김밥×5～6（隔天早餐也可）；오징어무침×1。合計約 5.1–6.0 萬。" },
      { title: "換店・돈벨롱（沙溪黑豬）", body: "흑돼지 삼겹살（黑豬五花）套餐偏貴、離沙溪遠；玩水後不建議硬開。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/63045505" },
      { label: "Eatbob 菜單", url: "https://eatbob.com/p/2185536" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=9mUmHn3mdo8U" }
    ]
  },
  {
    id: "d2-yeongmok",
    day: "D2 午｜12/6",
    name: "영목이네 表善店（永木家）",
    tip: "店員剔刺；不必再加整套貴價구이＋조림。",
    items: [
      { name: "순살갈치조림&통갈치구이 세트 3–4인（去刺燉白帶魚＋整條烤白帶魚套餐）", qty: "×1", unit: "123,000", sub: "123,000" }
    ],
    total: "123,000",
    alts: [
      { title: "備選 A・胃口較小", body: "若店家有 2–3인 較小套可改點（文件以 3–4인 價為準）；現場確認人數套餐差價。" },
      { title: "換店・제주스럽닭 중문（濟州樣炸雞）", body: "댕귤치킨／까망치킨（柑橘／黑芝麻炸雞）分食；約 2.5–3.5 萬，比白帶魚便宜很多。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1177023049" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=euTEbUDeZdFn" }
    ]
  },
  {
    id: "d2-olle",
    day: "D2 晚｜12/6",
    name: "偶來市場組合（現金）",
    tip: "매일통닭 建議先電話訂마농。小孩若怕辣，김밥選기본（原味）。",
    items: [
      { name: "매일통닭 마농 한마리（蒜味整雞）", qty: "×1", unit: "22,000", sub: "22,000" },
      { name: "다정이네 김밥（多靜家飯捲・기본／微辣混搭）", qty: "×4", unit: "4,500–5,500", sub: "18,000–22,000" },
      { name: "할머니떡집 오메기떡／감귤모찌（歐墨吉糕／柑橘麻糬）", qty: "×1", unit: "5,000", sub: "5,000" },
      { name: "（可選）양념닭강정(중)（甜辣炸雞塊・中）", qty: "×1", unit: "12,000", sub: "12,000" }
    ],
    total: "45,000–49,000（不含可選강정）",
    alts: [
      { title: "備選 A・怕蒜味", body: "改點 제주스럽닭 댕귤미니＋까망 SET（柑橘迷你＋黑芝麻套餐）約 2.5–3.0 萬，再加김밥＋오메기떡。" },
      { title: "備選 B・只要雞＋糕", body: "마농 한마리＋오메기떡；김밥隔天再買。約 2.7 萬起。" },
      { title: "備選 C・飯捲當隔天早", body: "今晚김밥×6（多 2 條明早吃）；選기본為主、少點매운멸치고추김밥（辣鯷魚飯捲）。" }
    ],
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
      { name: "호떡（糖餅）／순대（米血腸）／떡볶이（炒年糕）等", qty: "分食", unit: "—", sub: "30,000–40,000" }
    ],
    total: "30,000–40,000",
    alts: [
      { title: "備選 A・偏甜", body: "호떡（糖餅）為主＋飲料；小孩較接受，約 1.5–2.5 萬即可。" },
      { title: "備選 B・換店", body: "改양씨네 전복칼국수（鮑魚刀削麵）×3～4；見 Day 5 估價約 3.3–4.4 萬（刷卡較穩）。" }
    ],
    links: [
      { label: "Naver 地圖", url: "https://map.naver.com/p/entry/place/13224752" }
    ]
  },
  {
    id: "d3-sukseong",
    day: "D3 晚｜12/7",
    name: "숙성도 本店（熟成道｜已訂）",
    tip: "進門先點限量뼈등심（帶骨裡肌）。想多吃再加第二份（＋39,000）。",
    items: [
      { name: "960 숙성 뼈등심（960 熟成帶骨裡肌）", qty: "×1", unit: "39,000", sub: "39,000" },
      { name: "720 숙성 삼겹살（720 熟成五花肉）", qty: "×2", unit: "23,000", sub: "46,000" },
      { name: "갈치속젓볶음밥（白帶魚內臟醬炒飯）", qty: "×1", unit: "8,000", sub: "8,000" },
      { name: "된장술밥 어린이 안맵게（된장飯・小孩不辣）或冷麵", qty: "×1", unit: "9,000", sub: "9,000" }
    ],
    total: "102,000（加飲料／多肉約 12–14 萬）",
    alts: [
      { title: "備選 A・想多吃招牌", body: "뼈등심×2＋삼겹×1＋볶음밥；約 12.4 萬起（肉更多）。" },
      { title: "備選 B・小孩少肉", body: "뼈등심×1＋삼겹×1＋된장술밥×2；約 8–9 萬，肉量較保守。" },
      { title: "換店・서서방／대원가", body: "炭烤雞排見 Day 5；대원가 활전복해물탕（活鮑海鮮湯）偏貴，文件未細拆。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1249805999" },
      { label: "菜單彙整", url: "https://xn--299ayyj02d.com/%EB%A7%A4%EC%9E%A5/%EC%88%99%EC%84%B1%EB%8F%84-%EC%A0%9C%EC%A3%BC%EB%B3%B8%EC%A0%90" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=ax5XxH7fRRkQ" }
    ]
  },
  {
    id: "d4-bagel",
    day: "D4 早｜12/8",
    name: "런던베이글뮤지엄（倫敦貝果）",
    tip: "早到少排隊。",
    items: [
      { name: "베이글 플레인／감자치즈 等（原味／馬鈴薯起司貝果）", qty: "×4", unit: "3,800–5,500", sub: "15,200–22,000" },
      { name: "쪽파 갈릭 크림치즈（蔥蒜奶油起司）", qty: "×1～2", unit: "6,000–8,000", sub: "6,000–16,000" }
    ],
    total: "40,000–55,000",
    alts: [
      { title: "備選 A・三明治組合", body: "브릭레인 샌드위치（Brick Lane 三明治）×2＋베이글×2；合計仍約 4–5.5 萬。" },
      { title: "備選 B・少排隊外帶", body: "改오드랑 함덕 마농바게트（蒜味長棍）×1～2 外帶分食，約 7,300／條。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1422544447" },
      { label: "菜單整理", url: "https://redapple1052.tistory.com/entry/%EC%A0%9C%EC%A3%BC%EB%8F%84-%EB%9F%B0%EB%8D%98%EB%B2%A0%EC%9D%B4%EA%B8%80%EB%AE%A4%EC%A7%80%EC%97%84-%EC%A0%9C%EC%A3%BC-%EB%B0%A9%EB%AC%B8%ED%9B%84%EA%B8%B0-%EB%A9%94%EB%89%B4-%EC%9B%A8%EC%9D%B4%ED%8C%85-%EC%A3%BC%EC%B0%A8-%ED%8C%81" }
    ]
  },
  {
    id: "d4-ojo",
    day: "D4 午｜12/8",
    name: "오조해녀의집（五祖海女之家）",
    tip: "小孩友善；想加海味再點소라（螺）一盤分食。",
    items: [
      { name: "전복죽（鮑魚粥）", qty: "×4", unit: "12,000", sub: "48,000" },
      { name: "（可選）소라（螺）", qty: "×1", unit: "12,000", sub: "12,000" }
    ],
    total: "48,000（含소라 → 60,000）",
    alts: [
      { title: "備選 A・只要粥", body: "전복죽×4，不加소라；約 48,000，最快吃完好趕城山。" },
      { title: "換店・흑돼지", body: "제주본연 삼겹／목살 或 금돗 午間套餐；Day 3 已吃熟成道可跳過，當備選即可。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/11609038" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=3efAfsCPJuD8" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/272942" }
    ]
  },
  {
    id: "d4-bengdi",
    day: "D4 晚｜12/8",
    name: "벵디（本迪）",
    tip: "돌문어偏辣 → 小孩點치즈돈가스或전복죽。",
    items: [
      { name: "돌문어덮밥（石章魚蓋飯・偏辣）", qty: "×1", unit: "18,000", sub: "18,000" },
      { name: "뿔소라톳덮밥（角螺馬尾藻蓋飯）", qty: "×1", unit: "16,000", sub: "16,000" },
      { name: "치즈돈가스（起司豬排）", qty: "×2", unit: "16,000", sub: "32,000" }
    ],
    total: "66,000",
    alts: [
      { title: "備選 A・全不辣", body: "뿔소라톳덮밥×2＋치즈돈가스×2（或전복죽×2）；避開돌문어。約 6.4–6.8 萬。" },
      { title: "備選 B・大人多吃章魚", body: "돌문어덮밥×2＋치즈돈가스×2；小孩完全不碰辣。約 6.8 萬。" },
      { title: "換店・김녕오라이", body: "단새우회／모듬회（甜蝦生魚／綜合生魚）偏大人；兩大兩小較不建議。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/36176385" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=73VwfOhuUH1t" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/369055" }
    ]
  },
  {
    id: "d5-avebe",
    day: "D5 早｜12/9",
    name: "아베베 베이커리（Avebe）",
    tip: "可再加 1～2 種當伴手／路上吃。",
    items: [
      { name: "우도 땅콩 크림 도너츠（牛島花生奶油甜甜圈）", qty: "×4", unit: "3,300", sub: "13,200" }
    ],
    total: "13,200",
    alts: [
      { title: "備選 A・多帶伴手", body: "우도땅콩크림×4＋再加 2 個其他口味（以現場看板為準）；約 2 萬上下。" },
      { title: "備選 B・只要路上吃", body: "×2～3 就夠；省一點給中午닭갈비。" }
    ],
    links: [
      { label: "Naver 搜尋", url: "https://map.naver.com/p/search/%EC%95%84%EB%B2%A0%EB%B2%A0%20%EB%B2%A0%EC%9D%B4%EC%BB%A4%EB%A6%AC%20%EC%A0%9C%EC%A3%BC" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/1217632" }
    ]
  },
  {
    id: "d5-seoseobang",
    day: "D5 午｜12/9",
    name: "서서방숯불닭갈비（徐女婿炭烤雞排）",
    tip: "選양념不要매운；停 Elin 走路。",
    items: [
      { name: "모자반 숙성 숯불닭갈비 양념（馬尾藻熟成炭烤雞排・醬味）約 600–900g", qty: "—", unit: "—", sub: "48,000–58,000" },
      { name: "비빔막국수／물막국수（拌冷麵／水冷麵）", qty: "×2", unit: "7,000", sub: "14,000" }
    ],
    total: "62,000–72,000（寬估 55,000–75,000）",
    alts: [
      { title: "備選 A・肉少麵多", body: "닭갈비約 500–600g＋막국수×3～4；小孩多吃麵。約 5.5–6.5 萬。" },
      { title: "備選 B・換回숙성도", body: "星期三若서서방休息，改熟成道（天天營業）；點單見 D3。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1979345055" },
      { label: "Polle 메뉴", url: "https://polle.com/place/4pRzFv/%EC%84%9C%EC%84%9C%EB%B0%A9%20%EC%88%AF%EB%B6%88%EB%8B%AD%EA%B0%88%EB%B9%84" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=qaLElxtjlzN7" }
    ]
  },
  {
    id: "d5-yangssi",
    day: "D5 晚｜12/9",
    name: "양씨네 제주전복칼국수（楊氏家）",
    tip: "星期三是否營業請先電話；不行改숙성도或機場에그드랍。",
    items: [
      { name: "전복칼국수（鮑魚刀削麵）", qty: "×4", unit: "11,000", sub: "44,000" }
    ],
    total: "44,000",
    alts: [
      { title: "備選 A・胃口小", body: "전복칼국수×2＋전복죽（鮑魚粥）×2；較清爽。文件未載죽價，以現場為準。" },
      { title: "備選 B・起飛前改機場", body: "양씨네 休息就回機場 에그드랍；샌드위치×4 約 2.0–2.6 萬，營業至約 21:00。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1497347671" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=aoHTPnkaoJKL" },
      { label: "Hongsi", url: "https://hongsi.io/place/p/9f5c75b5-6473-434e-b79f-125eaf6c8e8c" }
    ]
  }
];
