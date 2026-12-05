// 兩大兩小點單：中文為主、韓文對照；金額為 KRW，頁面再換算台幣
// 匯率僅供粗估（約 1,000 KRW ≈ 25 TWD）
window.KRW_TO_TWD = 0.025;
window.ORDERS = [
  {
    id: "d1-eggdrop",
    day: "D1 早｜12/5",
    name: "機場 Egg Drop（에그드랍）",
    tip: "落地早餐；可加薯餅（해시브라운）。機場限定蛋塔另算。",
    items: [
      { zh: "吐司／三明治（單品約 4,900–6,200）", ko: "토스트／샌드위치", qty: "×4", unit: "5000-6500", sub: "20000-26000" }
    ],
    total: "20000-26000",
    alts: [
      { title: "備選 A・偏小孩", body: "美式火腿起司（아메리칸 햄&치즈）×4；口味單純。合計仍約 2.0–2.6 萬韓元（約 NT$500–650）。" },
      { title: "備選 B・加點飽足", body: "三明治×3＋薯餅（해시브라운）×2；或加機場限定蛋塔（另計）。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1070951385" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%97%90%EA%B7%B8%EB%93%9C%EB%9E%8D%20%EC%A0%9C%EC%A3%BC%EA%B3%B5%ED%95%AD" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=ylpTxbKPnlJo" },
      { label: "官網菜單", url: "https://eggdrop.com/menu" }
    ]
  },
  {
    id: "d1-eunhye",
    day: "D1 午｜12/5",
    name: "恩惠鮑魚（애월은혜전복）",
    tip: "大人烤鮑＋石鍋飯；小孩各一碗粥。桌常有／可加烤鯖魚（고등어구이）。",
    items: [
      { zh: "烤鮑魚（小）", ko: "전복구이(소)", qty: "×1", unit: 25000, sub: 25000 },
      { zh: "鮑魚石鍋飯", ko: "전복돌솥밥", qty: "×1", unit: 17000, sub: 17000 },
      { zh: "鮑魚粥", ko: "전복죽", qty: "×2", unit: 15000, sub: 30000 }
    ],
    total: 72000,
    alts: [
      { title: "備選 A・全粥友善", body: "鮑魚粥（전복죽）×4；最省事。約 60,000 韓元（約 NT$1,500）。" },
      { title: "備選 B・想多吃海味", body: "首選再加烤鯖魚（고등어구이；常送或另點，以現場為準）。" },
      { title: "換店・姐妹麵條", body: "豬肉湯麵（고기국수）×3～4；文件未載精確單價。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/38704266" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%95%A0%EC%9B%94%EC%9D%80%ED%98%9C%EC%A0%84%EB%B3%B5" },
      { label: "菜單彙整", url: "https://jeju.matjipnote.com/jejusi/eunhye-jeonbok-aewol/" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=8dQrQRKO8lHP" }
    ]
  },
  {
    id: "d1-manbok",
    day: "D1 晚｜12/5",
    name: "金萬福西歸浦（제주김만복）",
    tip: "可外帶回房；飯捲蘸／蓋涼拌魷魚吃。",
    items: [
      { zh: "萬福紫菜飯捲（含鮑）", ko: "만복이네김밥", qty: "×4", unit: 8900, sub: 35600 },
      { zh: "涼拌魷魚", ko: "오징어무침", qty: "×2", unit: 6500, sub: 13000 }
    ],
    total: 48600,
    alts: [
      { title: "備選 A・少小菜", body: "飯捲×4＋涼拌魷魚×1；約 42,100 韓元（約 NT$1,050）。" },
      { title: "備選 B・多買宵夜／明早", body: "飯捲×5～6＋涼拌魷魚×1；約 5.1–6.0 萬韓元（約 NT$1,300–1,500）。" },
      { title: "換店・Donbelong", body: "黑豬五花（흑돼지 삼겹살）偏貴且遠，玩水後不建議。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/63045505" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%A0%9C%EC%A3%BC%EA%B9%80%EB%A7%8C%EB%B3%B5%20%EC%84%9C%EA%B7%80%ED%8F%AC%EC%A0%90" },
      { label: "Eatbob 菜單", url: "https://eatbob.com/p/2185536" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=9mUmHn3mdo8U" }
    ]
  },
  {
    id: "d2-yeongmok",
    day: "D2 午｜12/6",
    name: "永木家表善（영목이네）",
    tip: "店員剔刺；不必再加整套貴價烤＋燉。",
    items: [
      { zh: "去刺燉白帶魚＋整條烤白帶魚套餐（3–4人）", ko: "순살갈치조림&통갈치구이 세트 3–4인", qty: "×1", unit: 123000, sub: 123000 }
    ],
    total: 123000,
    alts: [
      { title: "備選 A・胃口小", body: "若有較小人數套，現場確認差價後改點。" },
      { title: "換店・濟州樣炸雞", body: "柑橘／黑芝麻炸雞（댕귤／까망치킨）約 2.5–3.5 萬韓元（約 NT$625–875）。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1177023049" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%98%81%EB%AA%A9%EC%9D%B4%EB%84%A4%20%ED%91%9C%EC%84%A0" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=euTEbUDeZdFn" }
    ]
  },
  {
    id: "d2-olle",
    day: "D2 晚｜12/6",
    name: "偶來市場組合（現金）",
    tip: "每日炸雞建議先電話訂蒜味雞。小孩怕辣選原味飯捲。",
    items: [
      { zh: "蒜味整雞", ko: "매일통닭 마농 한마리", qty: "×1", unit: 22000, sub: 22000 },
      { zh: "多靜家飯捲（原味／微辣混搭）", ko: "다정이네 김밥", qty: "×4", unit: "4500-5500", sub: "18000-22000" },
      { zh: "歐墨吉糕／柑橘麻糬", ko: "오메기떡／감귤모찌", qty: "×1", unit: 5000, sub: 5000 },
      { zh: "（可選）甜辣炸雞塊・中", ko: "양념닭강정(중)", qty: "×1", unit: 12000, sub: 12000 }
    ],
    total: "45000-49000",
    totalNote: "不含可選雞塊",
    alts: [
      { title: "備選 A・怕蒜味", body: "改點柑橘迷你＋黑芝麻套餐（댕귤미니＋까망 SET）約 2.5–3.0 萬韓元，再加飯捲＋糕。" },
      { title: "備選 B・只要雞＋糕", body: "蒜味整雞＋歐墨吉糕；約 2.7 萬韓元起（約 NT$675）。" },
      { title: "備選 C・飯捲當明早", body: "今晚飯捲×6；少點辣鯷魚飯捲（매운멸치고추김밥）。" }
    ],
    links: [
      { label: "매일통닭 Naver", url: "https://map.naver.com/p/search/%EB%A7%A4%EC%9D%BC%ED%86%B5%EB%8B%AD%20%EC%84%9C%EA%B7%80%ED%8F%AC" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%84%9C%EA%B7%80%ED%8F%AC%EB%A7%A4%EC%9D%BC%EC%98%AC%EB%A0%88%EC%8B%9C%EC%9E%A5%EA%B3%B5%EC%98%81%EC%A3%BC%EC%B0%A8%EC%9E%A5" },
      { label: "다정이네", url: "https://www.diningcode.com/profile.php?rid=jiS9adGROQBi" },
      { label: "할머니떡집", url: "https://www.diningcode.com/profile.php?rid=F4xHZp6lTePW" },
      { label: "市場停車", url: "https://map.naver.com/p/entry/place/17043242" }
    ]
  },
  {
    id: "d3-oiljang",
    day: "D3 下午｜12/7",
    name: "五日市場點心（現金）",
    tip: "午餐已在 Aqua Planet 館內吃過，這裡當點心分食即可。",
    items: [
      { zh: "糖餅／米血腸／炒年糕等", ko: "호떡／순대／떡볶이", qty: "分食", unit: "—", sub: "20000-30000" }
    ],
    total: "20000-30000",
    alts: [
      { title: "備選 A・偏甜", body: "糖餅（호떡）為主；約 1.5–2.5 萬韓元（約 NT$375–625）。" },
      { title: "備選 B・換店", body: "楊氏家鮑魚刀削麵×3～4；約 3.3–4.4 萬韓元（約 NT$825–1,100）。" }
    ],
    links: [
      { label: "Naver 地圖", url: "https://map.naver.com/p/entry/place/13224752" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%A0%9C%EC%A3%BC%EB%AF%BC%EC%86%8D%EC%98%A4%EC%9D%BC%EC%9E%A5" },
    ]
  },
  {
    id: "d3-sukseong",
    day: "D3 晚｜12/7",
    name: "熟成道本店（숙성도｜已訂）",
    tip: "進門先點限量帶骨裡肌。想多吃再加第二份（＋39,000 韓元／約 NT$975）。",
    items: [
      { zh: "960 熟成帶骨裡肌", ko: "960 숙성 뼈등심", qty: "×1", unit: 39000, sub: 39000 },
      { zh: "720 熟成五花肉", ko: "720 숙성 삼겹살", qty: "×2", unit: 23000, sub: 46000 },
      { zh: "白帶魚內臟醬炒飯", ko: "갈치속젓볶음밥", qty: "×1", unit: 8000, sub: 8000 },
      { zh: "된장飯・小孩不辣／或冷麵", ko: "된장술밥 어린이 안맵게", qty: "×1", unit: 9000, sub: 9000 }
    ],
    total: 102000,
    totalNote: "加飲料／多肉約 12–14 萬韓元（約 NT$3,000–3,500）",
    alts: [
      { title: "備選 A・多招牌", body: "帶骨裡肌×2＋五花×1＋炒飯；約 12.4 萬韓元起（約 NT$3,100）。" },
      { title: "備選 B・小孩少肉", body: "帶骨裡肌×1＋五花×1＋된장飯×2；約 8–9 萬韓元（約 NT$2,000–2,250）。" },
      { title: "換店", body: "徐女婿炭烤雞排見 Day 5；대원가 活鮑鍋偏貴，未細拆。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1249805999" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%88%99%EC%84%B1%EB%8F%84%20%EB%B3%B8%EC%A0%90" },
      { label: "菜單彙整", url: "https://xn--299ayyj02d.com/%EB%A7%A4%EC%9E%A5/%EC%88%99%EC%84%B1%EB%8F%84-%EC%A0%9C%EC%A3%BC%EB%B3%B8%EC%A0%90" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=ax5XxH7fRRkQ" }
    ]
  },
  {
    id: "d4-bagel",
    day: "D4 早｜12/8",
    name: "倫敦貝果（런던베이글뮤지엄）",
    tip: "早到少排隊。",
    items: [
      { zh: "原味／馬鈴薯起司貝果等", ko: "베이글 플레인／감자치즈", qty: "×4", unit: "3800-5500", sub: "15200-22000" },
      { zh: "蔥蒜奶油起司", ko: "쪽파 갈릭 크림치즈", qty: "×1～2", unit: "6000-8000", sub: "6000-16000" }
    ],
    total: "40000-55000",
    alts: [
      { title: "備選 A・三明治組合", body: "Brick Lane 三明治×2＋貝果×2；合計仍約 4–5.5 萬韓元（約 NT$1,000–1,375）。" },
      { title: "備選 B・少排隊", body: "Audrang 蒜味長棍（마농바게트）×1～2，約 7,300 韓元／條（約 NT$180）。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1422544447" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EB%9F%B0%EB%8D%98%EB%B2%A0%EC%9D%B4%EA%B8%80%EB%AE%A4%EC%A7%80%EC%97%84%20%EC%A0%9C%EC%A3%BC" },
      { label: "菜單整理", url: "https://redapple1052.tistory.com/entry/%EC%A0%9C%EC%A3%BC%EB%8F%84-%EB%9F%B0%EB%8D%98%EB%B2%A0%EC%9D%B4%EA%B8%80%EB%AE%A4%EC%A7%80%EC%97%84-%EC%A0%9C%EC%A3%BC-%EB%B0%A9%EB%AC%B8%ED%9B%84%EA%B8%B0-%EB%A9%94%EB%89%B4-%EC%9B%A8%EC%9D%B4%ED%8C%85-%EC%A3%BC%EC%B0%A8-%ED%8C%81" }
    ]
  },
  {
    id: "d4-ojo",
    day: "D4 午｜12/8",
    name: "五祖海女之家（오조해녀의집）",
    tip: "小孩友善；想加海味再點螺一盤分食。",
    items: [
      { zh: "鮑魚粥", ko: "전복죽", qty: "×4", unit: 12000, sub: 48000 },
      { zh: "（可選）螺", ko: "소라", qty: "×1", unit: 12000, sub: 12000 }
    ],
    total: 48000,
    totalNote: "含螺 → 60,000 韓元（約 NT$1,500）",
    alts: [
      { title: "備選 A・只要粥", body: "鮑魚粥×4，不加螺；約 48,000 韓元（約 NT$1,200），好趕城山。" },
      { title: "換店・黑豬", body: "본연／금돗；Day 3 已吃熟成道可跳過。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/11609038" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%98%A4%EC%A1%B0%ED%95%B4%EB%85%80%EC%9D%98%EC%A7%91" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=3efAfsCPJuD8" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/272942" }
    ]
  },
  {
    id: "d4-bengdi",
    day: "D4 晚｜12/8",
    name: "本迪（벵디）",
    tip: "石章魚偏辣 → 小孩點起司豬排或鮑魚粥。",
    items: [
      { zh: "石章魚蓋飯（偏辣）", ko: "돌문어덮밥", qty: "×1", unit: 18000, sub: 18000 },
      { zh: "角螺馬尾藻蓋飯", ko: "뿔소라톳덮밥", qty: "×1", unit: 16000, sub: 16000 },
      { zh: "起司豬排", ko: "치즈돈가스", qty: "×2", unit: 16000, sub: 32000 }
    ],
    total: 66000,
    alts: [
      { title: "備選 A・全不辣", body: "馬尾藻蓋飯×2＋起司豬排×2（或鮑魚粥×2）；約 6.4–6.8 萬韓元（約 NT$1,600–1,700）。" },
      { title: "備選 B・大人多章魚", body: "石章魚蓋飯×2＋起司豬排×2；約 6.8 萬韓元（約 NT$1,700）。" },
      { title: "換店・김녕오라이", body: "生魚偏大人，兩大兩小較不建議。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/36176385" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EB%B2%B5%EB%94%94%20%EA%B9%80%EB%85%95" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=73VwfOhuUH1t" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/369055" }
    ]
  },
  {
    id: "d5-avebe",
    day: "D5 早｜12/9",
    name: "Avebe 烘焙（아베베）",
    tip: "可再加 1～2 種當伴手／路上吃。",
    items: [
      { zh: "牛島花生奶油甜甜圈", ko: "우도 땅콩 크림 도너츠", qty: "×4", unit: 3300, sub: 13200 }
    ],
    total: 13200,
    alts: [
      { title: "備選 A・多伴手", body: "再加 2 個其他口味；約 2 萬韓元（約 NT$500）。" },
      { title: "備選 B・少點", body: "×2～3 路上吃即可。" }
    ],
    links: [
      { label: "Naver 搜尋", url: "https://map.naver.com/p/search/%EC%95%84%EB%B2%A0%EB%B2%A0%20%EB%B2%A0%EC%9D%B4%EC%BB%A4%EB%A6%AC%20%EC%A0%9C%EC%A3%BC" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%95%84%EB%B2%A0%EB%B2%A0%20%EB%B2%A0%EC%9D%B4%EC%BB%A4%EB%A6%AC%20%EC%A0%9C%EC%A3%BC" },
      { label: "Siksin", url: "https://www.siksinhot.com/P/1217632" }
    ]
  },
  {
    id: "d5-seoseobang",
    day: "D5 午｜12/9",
    name: "徐女婿炭烤雞排（서서방）",
    tip: "選醬味不要辣；停 Elin 走路。",
    items: [
      { zh: "馬尾藻熟成炭烤雞排・醬味 約 600–900g", ko: "모자반 숙성 숯불닭갈비 양념", qty: "—", unit: "—", sub: "48000-58000" },
      { zh: "拌冷麵／水冷麵", ko: "비빔막국수／물막국수", qty: "×2", unit: 7000, sub: 14000 }
    ],
    total: "62000-72000",
    totalNote: "寬估 55,000–75,000 韓元（約 NT$1,375–1,875）",
    alts: [
      { title: "備選 A・肉少麵多", body: "雞排 500–600g＋冷麵×3～4；約 5.5–6.5 萬韓元（約 NT$1,375–1,625）。" },
      { title: "備選 B・換熟成道", body: "星期三若休息，改熟成道（見 D3）。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1979345055" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%84%9C%EC%84%9C%EB%B0%A9%EC%88%AF%EB%B6%88%EB%8B%AD%EA%B0%88%EB%B9%84" },
      { label: "Polle 메뉴", url: "https://polle.com/place/4pRzFv/%EC%84%9C%EC%84%9C%EB%B0%A9%20%EC%88%AF%EB%B6%88%EB%8B%AD%EA%B0%88%EB%B9%84" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=qaLElxtjlzN7" }
    ]
  },
  {
    id: "d5-yangssi",
    day: "D5 晚｜12/9",
    name: "楊氏家鮑魚刀削麵（양씨네）",
    tip: "星期三是否營業請先電話；不行改熟成道或機場 Egg Drop。",
    items: [
      { zh: "鮑魚刀削麵", ko: "전복칼국수", qty: "×4", unit: 11000, sub: 44000 }
    ],
    total: 44000,
    alts: [
      { title: "備選 A・胃口小", body: "刀削麵×2＋鮑魚粥×2（粥價以現場為準）。" },
      { title: "備選 B・改機場", body: "Egg Drop 三明治×4；約 2.0–2.6 萬韓元（約 NT$500–650），營業約至 21:00。" }
    ],
    links: [
      { label: "Naver", url: "https://map.naver.com/p/entry/place/1497347671" },
      { label: "Kakao", url: "https://map.kakao.com/link/search/%EC%96%91%EC%94%A8%EB%84%A4%20%EC%A0%9C%EC%A3%BC%EC%A0%84%EB%B3%B5%EC%B9%BC%EA%B5%AD%EC%88%98" },
      { label: "Diningcode", url: "https://www.diningcode.com/profile.php?rid=aoHTPnkaoJKL" },
      { label: "Hongsi", url: "https://hongsi.io/place/p/9f5c75b5-6473-434e-b79f-125eaf6c8e8c" }
    ]
  }
];
