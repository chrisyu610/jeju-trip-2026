(function () {
  const root = document.getElementById("app");
  root.innerHTML = `
    <header class="hero">
      <p class="back"><a href="index.html">← 回行程</a></p>
      <h1>加油指南</h1>
      <p>Seltos 是汽油・滿油取還・自助選「휘발유 → 가득」</p>
      <p class="hero-tools">
        <a href="order.html">點單建議</a>
        <a href="toilet.html">廁所備忘</a>
      </p>
    </header>

    <main class="order-main">
      <article class="card order-card">
        <p class="eyebrow">先記這四個</p>
        <h2>必選韓文</h2>
        <table class="price-table fuel-table">
          <thead><tr><th>意思</th><th>選／說</th></tr></thead>
          <tbody>
            <tr><td class="dish"><div class="zh">無鉛汽油（你的車）</div></td><td class="num"><strong>휘발유</strong><div class="ko-line">三個字</div></td></tr>
            <tr><td class="dish"><div class="zh">加滿（還車前）</div></td><td class="num"><strong>가득</strong><div class="ko-line">或 만땅</div></td></tr>
            <tr><td class="dish"><div class="zh">信用卡</div></td><td class="num"><strong>신용카드</strong></td></tr>
            <tr><td class="dish"><div class="zh">柴油（不要選）</div></td><td class="num"><strong>경유</strong><div class="ko-line">兩個字</div></td></tr>
          </tbody>
        </table>
        <p class="note">取車時請店員指油箱蓋標示並拍照；不要只靠油槍顏色判斷。</p>
      </article>

      <article class="card order-card">
        <p class="eyebrow">不想自助</p>
        <h2>人工加油</h2>
        <p class="note">招牌<strong>沒有「셀프」</strong>＝人工站（油價略貴）。開到油槍旁、熄火、開油箱蓋，把下面字給店員看即可。</p>
        <table class="price-table fuel-table">
          <thead><tr><th>要說的</th><th>韓文</th></tr></thead>
          <tbody>
            <tr><td class="dish"><div class="zh">汽油加滿</div></td><td class="num"><strong>휘발유 가득이요</strong></td></tr>
            <tr><td class="dish"><div class="zh">刷卡</div></td><td class="num"><strong>카드요</strong></td></tr>
            <tr><td class="dish"><div class="zh">要收據</div></td><td class="num"><strong>영수증 주세요</strong></td></tr>
          </tbody>
        </table>
      </article>

      <article class="card order-card">
        <p class="eyebrow">셀프</p>
        <h2>自助步驟</h2>
        <ol class="fuel-steps">
          <li>對準油箱側停車 → <strong>熄火</strong> → 開油箱蓋</li>
          <li>碰靜電消除（有的站會要求）→ 按 <strong>시작</strong></li>
          <li>付款選 <strong>신용카드</strong></li>
          <li>油種選 <strong>휘발유</strong></li>
          <li>還車前選 <strong>가득</strong>；中途可選 1–10 萬韓元快捷鍵</li>
          <li>會員卡選 <strong>없음</strong> 跳過</li>
          <li>插信用卡（依機器指示）</li>
          <li>螢幕可能<strong>預扣約 15 萬韓元</strong>，實際只扣加油金額</li>
          <li>插入油槍會自動加；跳停後掛回</li>
          <li>取回卡與 <strong>영수증（收據）</strong>，關好油箱蓋</li>
        </ol>
        <p class="note">刷卡失敗：改找非셀프人工站，或請站內人員協助。</p>
      </article>

      <article class="card order-card">
        <p class="eyebrow">何時加</p>
        <h2>時機建議</h2>
        <ul class="fuel-bullets">
          <li><strong>Day 5（12/9）</strong>：約 18:15–18:45 順路加滿；已加滿就跳過。不要卡還車前 30 分才加。</li>
          <li><strong>今日建議（市區最低約 1,864／L）</strong>：有去道頭 → <strong>도두 self 주유소</strong>；否則 <strong>합동청사주유소</strong>（연삼로）或 <strong>우리주유소</strong>（서광로，近還車）。勿為省錢開去西歸浦。</li>
          <li>可 Day 4 晚在蓮洞／市區先加滿，或還車當天提早加。</li>
          <li>Naver Map 可看即時油價；現場招牌為準。</li>
          <li>東部／山區加油站較疏，油量剩 <strong>1/4～1/3</strong> 就找機會加。</li>
        </ul>
        <div class="btns">
          <a class="btn naver" href="https://map.naver.com/p/search/%EC%A0%9C%EC%A3%BC%20%EC%A3%BC%EC%9C%A0%EC%86%8C" target="_blank" rel="noopener">Naver 搜加油站</a>
          <a class="btn kakao" href="https://map.kakao.com/link/search/%EC%A0%9C%EC%A3%BC%20%EC%A3%BC%EC%9C%A0%EC%86%8C" target="_blank" rel="noopener">Kakao 搜加油站</a>
          <a class="btn link" href="https://map.naver.com/p/entry/place/11704744" target="_blank" rel="noopener">還車點 Autohouse</a>
          <a class="btn order" href="index.html#d5">回 Day 5 行程</a>
        </div>
      </article>

      <article class="card order-card">
        <p class="eyebrow">還車</p>
        <h2>還車前</h2>
        <ol class="fuel-steps">
          <li>加滿、留收據</li>
          <li>導航回 Jeju Autohouse（제주오토하우스／064-751-8000）</li>
          <li>人員核對油量與車況 → 搭接駁回機場</li>
        </ol>
        <p class="note">燃油政策：滿油取、滿油還；不足會收加油費。</p>
      </article>
    </main>
    <footer>油種以取車確認為準；本頁不含訂位編號等私人資料。</footer>`;
})();
