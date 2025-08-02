const loading = document.querySelector('#loading');
window.addEventListener('load',() => {
  loading.classList.add('loaded');
});

const menu = document.querySelector('#famous-list');

const lists =
[
  {
    name:'五平餅',
    img:'五平餅.jpg'
  },
  {
    name:'栗きんとん',
    img:'栗きんとん.jpg'
  },
  {
    name:'朴葉寿司',
    img:'朴葉寿司.jpg'
  },
  {
    name:'えなハヤシ',
    img:'えなハヤシ.jpg'
  },
  {
    name:'カステラ',
    img:'カステラ.jpg'
  },
  {
    name:'ゆず製品',
    img:'ゆず.jpg'
  },
  {
    name:'恵那峡',
    img:'恵那峡.JPG'
  },
  {
    name:'岩村城跡',
    img:'岩村城跡.JPG'
  },
  {
    name:'いわむら城下町',
    img:'城下町.JPG'
  },
  {
    name:'道の駅　おばあちゃん市・山岡',
    img:'おばあちゃん市.JPG'
  },
  {
    name:'日本大正村',
    img:'大正村.JPG'
  },
  {
    name:'道の駅　らっせいみさと',
    img:'らっせいみさと.JPG'
  },
  {
    name:'明知鉄道',
    img:'明知鉄道.JPG'
  },
  {
    name:'坂折棚田',
    img:'坂折棚田.JPG'
  }
];

for(let i = 0; i < lists.length; i++)
{
  const {name, img} = lists[i];
  const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2></div>`;
  menu.insertAdjacentHTML('beforeend', content);

  console.log(`名所・名所: ${name}`);
}