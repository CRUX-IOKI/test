// JSONデータ（サンプル）
const data = {
  "hosts": [
    { "名前": "蓮", "ランク": "S", "写真": "https://example.com/images/ren.jpg", "指名本数": 25, "紹介文": "明るく楽しい雰囲気で盛り上げます！" },
    { "名前": "海斗", "ランク": "A", "写真": "https://example.com/images/kaito.jpg", "指名本数": 18, "紹介文": "落ち着いたトークで癒します。" },
    { "名前": "颯太", "ランク": "B", "写真": "https://example.com/images/sota.jpg", "指名本数": 10, "紹介文": "フレッシュな笑顔で初来店も安心！" }
  ],
  "drinks": [
    { "名前": "シャンパン", "価格": 12000 },
    { "名前": "ワイン", "価格": 8000 },
    { "名前": "ウイスキー", "価格": 10000 }
  ],
  "events": [
    { "タイトル": "蓮バースデー", "日付": "2025-10-15", "説明": "特別な1日！シャンパンタワーも開催" },
    { "タイトル": "海斗イベント", "日付": "2025-11-01", "説明": "楽しいゲームとプレゼント企画あり" }
  ]
};

// ホストカード生成
const hostsContainer = document.getElementById('hosts');
data.hosts.forEach(host => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${host.写真}" alt="${host.名前}">
    <h2>${host.名前}</h2>
    <p>ランク: ${host.ランク}</p>
    <p>指名本数: ${host.指名本数}</p>
    <p>${host.紹介文}</p>
  `;
  hostsContainer.appendChild(card);
});

// ドリンクカード生成
const drinksContainer = document.getElementById('drinks');
data.drinks.forEach(drink => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h2>${drink.名前}</h2>
    <p>価格: ${drink.価格}円</p>
  `;
  drinksContainer.appendChild(card);
});

// イベントカード生成
const eventsContainer = document.getElementById('events');
data.events.forEach(event => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h2>${event.タイトル}</h2>
    <p>日付: ${event.日付}</p>
    <p>${event.説明}</p>
  `;
  eventsContainer.appendChild(card);
});
