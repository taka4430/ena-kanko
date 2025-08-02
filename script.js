const loading = document.querySelector('#loading');
window.addEventListener('load',() => {
  loading.classList.add('loaded');
});

const scenicsImg = document.getElementById("scenics");
const images = [
  "img/城下町.JPG",
  "img/明知鉄道.JPG",
  "img/恵那峡.JPG"
];

let value = 0;

function changeImageByClick() {
  value = (value + 1) % images.length;
  scenicsImg.src = images[value];
}

scenicsImg.addEventListener("click", changeImageByClick);

const menu = document.querySelector('#famous-list');

const lists =
[
  {name:'五平餅',img:'五平餅.jpg'},
  {name:'栗きんとん',img:'栗きんとん.jpg'},
  {name:'朴葉寿司',img:'朴葉寿司.jpg'},
  {name:'恵那峡',img:'恵那峡.JPG'},
  {name:'岩村城跡',img:'岩村城跡.JPG'},
  {name:'道の駅　おばあちゃん市',img:'おばあちゃん市.JPG'}
];

for(let i = 0; i < lists.length; i++)
{
  const {name, img} = lists[i];
  const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2></div>`;
  menu.insertAdjacentHTML('beforeend', content);

  console.log(`名物・名所: ${name}`);
}

const springList = document.querySelector('#spring-events');
const summerList = document.querySelector('#summer-events');

const eventlists = [
  { 
    name: '恵那峡さくらまつり🌸', 
    setumei: '恵那峡周辺で開催される桜の名所イベント。夜桜ライトアップや露店も出店。' 
  },
  { 
    name: '坂折棚田田植え体験🌾', 
    setumei: '日本の棚田百選に選ばれた坂折棚田での田植え体験。地元の食文化も楽しめる。'
  },
  { 
    name: '中山道広重美術館 春の特別展🖼', 
    setumei: '浮世絵や歴史文化に触れる展覧会。恵那宿の歴史と重ねて楽しめる。'
  },
  { 
    name: '岩村城下町 夏まつり（岩村夏祭り）🩴', 
    setumei: '岩村城跡周辺で行われる伝統的な夏祭り。浴衣姿の人々と風情ある街並みが特徴。' 
  },
  { 
    name: '阿木川ダム湖上祭り（阿木夏まつり）👘', 
    setumei: '阿木川ダム周辺で行われる花火大会と屋台イベント。水辺の涼しさと夏の風物詩が融合。' 
  },
  { 
    name: '恵那納涼夏まつり（恵那まつり）🎆', 
    setumei: '市街地で開催される盆踊りや花火大会。地域最大級の夏イベント。' 
  }
];

for (let i = 0; i < eventlists.length; i++) {
  const { name, setumei } = eventlists[i];
  const content = `<div><h3>${name}</h3><p>${setumei}</p></div>`;

  if (i < 3) {
    springList.insertAdjacentHTML('beforeend', content);
  } else {
    summerList.insertAdjacentHTML('beforeend', content);
  }
}

const autumnList = document.querySelector('#autumn-events');
const winterList = document.querySelector('#winter-events');

const eventlistsadd = [
  { 
    name: '恵那峡もみじまつり🍁', 
    setumei: '紅葉シーズンにあわせて行われる観光イベント。遊覧船と紅葉が名物。' 
  },
  { 
    name: '銀の森マルシェ（秋の収穫祭）🍠', 
    setumei: '「恵那 銀の森」敷地内で開催される地元グルメやクラフトのマルシェ。'
  },
  { 
    name: '岩村酒蔵開き・試飲会（女城主祭り）🍶', 
    setumei: '岩村の名物地酒「女城主」の蔵開き。試飲や酒蔵ツアーが人気。'
  },
  { 
    name: '恵那山スノーシュー体験会🏔︎', 
    setumei: '恵那山麓で開催されるアウトドアイベント。雪上を歩く体験ができる。' 
  },
  { 
    name: '木曽路氷雪の灯まつり（中津川共催）🕯️', 
    setumei: '近隣中津川市と連携したイルミネーション＆灯籠イベント。恵那市内も一部点灯。' 
  },
  { 
    name: '新春恵那神社初詣・節分祭🎍', 
    setumei: '地域の守り神である恵那神社での新年・節分行事。和太鼓や甘酒のふるまいも。' 
  }
];

for (let i = 0; i < eventlistsadd.length; i++) {
  const { name, setumei } = eventlistsadd[i];
  const content = `<div><h3>${name}</h3><p>${setumei}</p></div>`;
  
  if (i < 3) {
    autumnList.insertAdjacentHTML('beforeend', content);
  } else {
    winterList.insertAdjacentHTML('beforeend', content);
  }
}

const toggleButton = document.getElementById('toggleButton');
const toggleContent = document.getElementById('toggleContent');

toggleButton.addEventListener('click', function () {
  if (toggleContent.style.display === 'none') {
    toggleContent.style.display = 'block';
    toggleButton.textContent = '非表示';
  } else {
    toggleContent.style.display = 'none';
    toggleButton.textContent = 'さらに表示';
  }
});