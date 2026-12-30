// ============================================================
// ДАННЫЕ КАТАЛОГА
// Все названия, описания, цены, ссылки и пути к фото находятся здесь.
// Фотографии положи в папку images/ с указанными именами.
// ============================================================

const IMAGES_PATH = 'images/';

const WISHES = [
{
  id: 1,
  name: 'MacBook Pro 14″',
  price: 219990,
  currency: 'RUB',
  description: 'Apple MacBook Pro 14" (2026). Процессор M5 Pro, 15-ядерный CPU, 16-ядерный GPU, 24 ГБ объединённой памяти, SSD 1 ТБ. Цвет: Space Black (чёрный космос). Артикул MGDR4.',
  image: 'MacBook.png',
  url: 'https://pitergsm.ru/catalog/mac/macbook-pro/macbook-pro-14-2026/161399/'
},
  {
    id: 2,
    name: 'Magnetic wireless charger',
    price: 2990,
    currency: 'RUB',
    description: 'Hoco CQ3 Folding 3-in-1 magnetic wireless fast charger',
    image: 'Hoco.png',
    url: 'https://pitergsm.ru/catalog/accessories/zaryadnye-ustroystva/besprovodnye-zaryadki/35582/'
  },
  {
    id: 3,
    name: 'Batmobil',
    price: 2010,
    currency: 'EUR',
    description: 'Batmobil aus Batmans Lego',
    image: 'orig.png',
    url: ''
  },
  {
    id: 4,
    name: 'Кропнутая куртка-пальто',
    price: 7990,
    currency: 'RUB',
    description: 'Размер 48-50',
    image: 'coat.png',
    url: 'https://www.avito.ru/cherepovets/odezhda_obuv_aksessuary/soulgallery_kropnutaya_kurtka_8371177799'
  },
  {
    id: 5,
    name: 'Коврик starfit',
    price: 1590,
    currency: 'RUB',
    description: 'Размер 185, черный',
    image: 'starfit.png',
    url: 'https://www.ozon.ru/product/kovrik-dlya-yogi-i-fitnesa-tolstyy-sportivnyy-starfit-351657869/?at=1hCp1NWx-Ss0AZ0T675oHaZ69L9hHTee&sh=evl7338k5w'
  },
  {
    id: 6,
    name: 'Apple iPhone',
    price: 129000,
    currency: 'RUB',
    description: 'Apple iPhone 17 Pro 512GB,nano-SIM + eSIM, Deep Blue',
    image: 'IPhone.png',
    url: 'https://pitergsm.ru/catalog/phones/iphone/iphone-17-pro/nano-sim-esim/121091/'
  },
  {
    id: 7,
    name: 'Электрическая зубная щетка',
    price: 5490,
    currency: 'RUB',
    description: 'Oral-B Pro 3',
    image: 'Oral-B-Pro-3.png',
    url: ''
  },
  {
    id: 8,
    name: 'Корабль Капитана Джека Воробья',
    price: 55990,
    currency: 'RUB',
    description: 'LEGO Пиратский корабль Капитана Джека Воробья',
    image: 'Korable.png',
    url: ''
  },
  {
    id: 9,
    name: 'Лонгслив Levis',
    price: 1290,
    currency: 'RUB',
    description: 'Размер 48-50',
    image: 'LEVIS.png',
    url: 'https://www.avito.ru/moskva/odezhda_obuv_aksessuary/longsliv_levis_8399088243?context=H4sIAAAAAAAA_0q0MrKqLrYytlIqLkpWsi62srRSSkssyy_KLEktBvENrZQqQLSRkZVSQJ6uX1pisVtIYGpKSL55lkuwuZtpupJ1LSAAAP__gEtCnkYAAAA'
  },
  {
    id: 10,
    name: 'Nike sneakers',
    price: 15990,
    currency: 'RUB',
    description: "Nike Air Max 95 Essential 'Triple Black' 43-44",
    image: 'blak-kroks.png',
    url: 'https://www.avito.ru/moskva/odezhda_obuv_aksessuary/nike_air_max_95_essential_triple_black_7804630795?context=H4sIAAAAAAAA_0q0MrKqLrYytlIqLkpWsi62srRSSkssyy_KLEktBvENrZQqQLSRkZWSZXpKeY5LpmeIQWVwhWFWgXNYWZZzoJJ1LSAAAP__5LZODEYAAAA'
  },
  {
    id: 11,
    name: 'Сноуборд Rome RAVINE',
    price: 69990,
    currency: 'RUB',
    description: '',
    image: 'Snowboard.png',
    url: 'https://trial-sport.ru/catalog/51526/1070639/3131341'
  },
  {
    id: 12,
    name: 'Браслет из серебра',
    price: 5990,
    currency: 'RUB',
    description: 'Размер 18',
    image: 'sokolov-fly.png',
    url: 'https://sokolov.ru/jewelry-catalog/product/94050987/?size=18'
  },
  {
    id: 14,
    name: 'Худи Gucci с лампасами',
    price: 777,
    currency: 'RUB',
    description: 'Только оригинал, размер 48-50',
    image: 'Gucci.png',
    url: ''
  },
  {
    id: 15,
    name: 'Nike sneakers',
    price: 16990,
    currency: 'RUB',
    description: 'Nike Shox TL Black University Red Gradient',
    image: 'NikeShoxTL.png',
    url: 'https://www.avito.ru/sankt-peterburg/odezhda_obuv_aksessuary/nike_shox_tl_black_university_red_gradient_7636502929?slocation=107621&context=H4sIAAAAAAAA_wE_AMD_YToyOntzOjEzOiJsb2NhbFByaW9yaXR5IjtiOjA7czoxOiJ4IjtzOjE2OiJ1dnZSUWNYY2hPVXhtaW55Ijt9HXckpD8AAAA'
  },
{
  id: 16,
  name: 'Беспроводные игровые наушники HyperX',
  price: 9990,
  currency: 'RUB',
  description: 'Белые полноразмерные беспроводные игровые наушники с микрофоном. Радиоканал 2.4 ГГц, USB Type-C, Bluetooth. Артикул Ozon: 6129591892.',
  image: 'HyperX.png',
  url: 'https://www.ozon.ru/product/hyperx-naushniki-besprovodnye-s-mikrofonom-1more-aero-radiokanal-usb-type-c-belyy-6129591892/'
},
  {
    id: 17,
    name: 'Кошелек Christian Louboutin',
    price: 4990,
    currency: 'RUB',
    description: '',
    image: 'Wallet.png',
    url: 'https://www.avito.ru/sankt-peterburg/odezhda_obuv_aksessuary/koshelek_vizitnitsa_christian_louboutin_novaya_8472772624?context=H4sIAAAAAAAA_0q0MrKqLrYytlIqLkpWsi62srRSSkssyy_KLEktBvENrZQqQLZkZVSvlG4S1ayY0FwaWpKcLJXZKJffIRZoJJ1LSAAAP__mZf52kYAAAA'
  },
  {
    id: 18,
    name: 'Браслет Hermes',
    price: 1399,
    currency: 'RUB',
    description: '',
    image: 'Hermes.png',
    url: 'https://www.avito.ru/saransk/chasy_i_ukrasheniya/braslet_hermes_seryy_s_chernym_komplekt_8390574510?context=H4sIAAAAAAAA_0q0MrKqLrYytlIqLkpWsi62srRSSkssyy_KLEktBvENrZQqQLZkZWSf6lZhaVpWFKgt5FLkZtrhbOvk1lIuZJ1LSAAAP__WbJbskYAAAA'
  },
  {
  id: 19,
  name: 'Свитер Polo Ralph Lauren',
  price: 3690,
  currency: 'RUB',
  description: 'Размер М',
  image: 'Polo.png',
  url: 'https://www.avito.ru/sankt-peterburg/odezhda_obuv_aksessuary/sviter_polo_ralph_lauren_8509265016'
},
{
  id: 20,
  name: 'Polo Ralph Lauren — свитер',
  price: 2090,
  currency: 'RUB',
  description: 'Размер M',
  image: 'Polo2.png',
  url: 'https://www.avito.ru/moskva/odezhda_obuv_aksessuary/polo_ralph_lauren_sviter_8482305766'
},
  {
    id: 21,
    name: 'Ewing 33 HI OG White/Gum',
    price: 140,
    currency: 'USD',
    description: 'Высокие баскетбольные кроссовки Patrick Ewing, белая кожа, резиновая подошва Gum. Артикул 1EW90014-108. Цена на официальном сайте без учёта доставки.',
    image: 'Ewing33Hi.webp',
    url: 'https://shop.ewingathletics.com/products/33-hi-og-white-gum-preorder'
  },
  {
    id: 22,
    name: 'Рюкзак MCM × BAPE Dragon',
    price: 1200,
    currency: 'USD',
    description: 'Stark Lunar New Year Black Visetos Day Pack, коллекция 2024 года. Чёрный с золотым драконом. Цена найденного б/у экземпляра на eBay без учёта доставки.',
    image: 'MCMBapeDragon.webp',
    url: 'https://www.ebay.com/itm/237268781630'
  },
  {
    id: 23,
    name: 'Alexander McQueen Oversized Black Lux Gloss',
    price: 890,
    currency: 'USD',
    description: 'Оригинал, чёрная глянцевая модель 682398 W4RY1 1073. Розничная цена при выпуске по данным StockX — $890; актуальная цена производителя не подтверждена. Точной модели в текущем официальном каталоге не найдено.',
    image: 'McQueenBlackLuxGloss.png',
    url: 'https://www.alexandermcqueen.com/en-us/ca/men/shoes/sneakers',
    urlLabel: 'Официальный каталог McQueen',
    referenceUrl: 'https://stockx.com/alexander-mcqueen-oversized-black-lux-gloss',
    referenceLabel: 'Точная модель и исходная цена'
  },
  {
    id: 24,
    name: 'Jean Paul Gaultier Le Beau Paradise Garden',
    price: 135,
    currency: 'EUR',
    description: 'Оригинальная парфюмерная вода (Eau de Parfum), 125 мл. Цена на официальном французском сайте бренда — 135 € (30.12.2026), без доставки.',
    image: 'LeBeauParadiseGarden.jpg',
    url: 'https://www.jeanpaulgaultier.com/fr/fr/p/gamme-le-beau/le-beau-paradise-garden-eau-de-parfum-000000000065199801',
    urlLabel: 'Официальный сайт Jean Paul Gaultier'
  }
];

const currencySymbols = { RUB: '₽', USD: '$', EUR: '€' };
const wishList = document.getElementById('wish-list');
const emptyState = document.getElementById('empty-state');

const modalOverlay = document.getElementById('modal-overlay');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalPrice = document.getElementById('modal-price');
const modalDescription = document.getElementById('modal-description');
const modalLink = document.getElementById('modal-link');
const modalReference = document.getElementById('modal-reference');

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function formatPrice(price, currency = 'RUB') {
  if (price === null || price === undefined || price === '') return '';
  const symbol = currencySymbols[currency] || currency;
  const formatted = Number(price).toLocaleString('ru-RU');
  return currency === 'RUB' ? `${formatted} ${symbol}` : `${symbol}${formatted}`;
}

// Обратный отсчёт до 6 декабря
const BIRTHDAY = new Date(new Date().getFullYear(), 11, 6);
if (BIRTHDAY < new Date()) BIRTHDAY.setFullYear(BIRTHDAY.getFullYear() + 1);

function updateCountdown() {
  const diff = BIRTHDAY - new Date();
  const countdown = document.getElementById('countdown-text');

  if (diff <= 0) {
    countdown.textContent = 'Сегодня';
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const pad = n => String(n).padStart(2, '0');

  countdown.innerHTML =
    `${pad(d)}<small>д</small> ${pad(h)}<small>ч</small> ${pad(m)}<small>м</small>`;
}

function renderWishes() {
  if (!WISHES.length) {
    wishList.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  wishList.innerHTML = WISHES.map(wish => {
    const imageHTML = wish.image
      ? `<div class="wish-image"><img src="${IMAGES_PATH}${encodeURIComponent(wish.image)}" alt="${escapeHTML(wish.name)}" loading="lazy"></div>`
      : '';
    const priceHTML = wish.price
      ? `<div class="price">${escapeHTML(formatPrice(wish.price, wish.currency))}</div>`
      : '';

    return `
      <article class="wish-card" data-id="${wish.id}" tabindex="0" role="button" aria-label="Подробнее: ${escapeHTML(wish.name)}">
        <h3>${escapeHTML(wish.name)}</h3>
        ${imageHTML}
        ${priceHTML}
      </article>
    `;
  }).join('');

  wishList.querySelectorAll('.wish-card').forEach(card => {
    const open = () => openModal(Number(card.dataset.id));
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });

  wishList.querySelectorAll('.wish-card img').forEach(img => {
    img.addEventListener('load', drawDividers);
    img.addEventListener('error', drawDividers);
  });

  drawDividers();
  observeCards();
}

function openModal(id) {
  const wish = WISHES.find(item => item.id === id);
  if (!wish) return;

  modalTitle.textContent = wish.name;

  if (wish.image) {
    modalImage.innerHTML = '';
    const img = document.createElement('img');
    img.src = `${IMAGES_PATH}${wish.image}`;
    img.alt = wish.name;
    modalImage.appendChild(img);
    modalImage.style.display = '';
  } else {
    modalImage.innerHTML = '';
    modalImage.style.display = 'none';
  }

  modalPrice.textContent = formatPrice(wish.price, wish.currency);
  modalDescription.textContent = wish.description || '';

  if (wish.url) {
    modalLink.href = wish.url;
    modalLink.textContent = wish.urlLabel || 'Открыть ссылку';
    modalLink.style.display = '';
  } else {
    modalLink.removeAttribute('href');
    modalLink.style.display = 'none';
  }

  if (wish.referenceUrl) {
    modalReference.href = wish.referenceUrl;
    modalReference.textContent = wish.referenceLabel || 'Дополнительная ссылка';
    modalReference.style.display = '';
  } else {
    modalReference.removeAttribute('href');
    modalReference.style.display = 'none';
  }

  modalOverlay.classList.add('active');
  modalOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close').focus();
}

function closeModal() {
  modalOverlay.classList.remove('active');
  modalOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', event => {
  if (event.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});

function drawDividers() {
  document.querySelectorAll('.card-divider').forEach(el => el.remove());
  const cards = Array.from(document.querySelectorAll('.wish-card'));
  if (!cards.length) return;

  cards.forEach(card => {
    const style = getComputedStyle(card);
    const pt = parseFloat(style.paddingTop);
    const pb = parseFloat(style.paddingBottom);
    const pl = parseFloat(style.paddingLeft);
    const pr = parseFloat(style.paddingRight);

    const right = document.createElement('div');
    right.className = 'card-divider card-divider-right';
    right.style.cssText = `position:absolute;top:${pt}px;right:-2px;width:2px;height:${card.offsetHeight - pt - pb}px;background:#FF6347;border-radius:10px;z-index:1;`;
    card.appendChild(right);

    const bottom = document.createElement('div');
    bottom.className = 'card-divider card-divider-bottom';
    bottom.style.cssText = `position:absolute;left:${pl}px;bottom:-2px;width:${card.offsetWidth - pl - pr}px;height:2px;background:#FF6347;border-radius:10px;z-index:1;`;
    card.appendChild(bottom);
  });

  const rows = {};
  cards.forEach(card => {
    const top = Math.round(card.getBoundingClientRect().top);
    (rows[top] ||= []).push(card);
  });
  const rowKeys = Object.keys(rows).map(Number).sort((a, b) => a - b);

  rowKeys.forEach((top, rowIndex) => {
    const row = rows[top];
    row.forEach((card, cardIndex) => {
      if (cardIndex === row.length - 1) card.querySelector('.card-divider-right')?.remove();
      if (rowIndex === rowKeys.length - 1) card.querySelector('.card-divider-bottom')?.remove();
    });
  });
}

const cardObserver = new ResizeObserver(() => requestAnimationFrame(drawDividers));
function observeCards() {
  document.querySelectorAll('.wish-card').forEach(card => cardObserver.observe(card));
}

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(drawDividers, 150);
});

renderWishes();
updateCountdown();
setInterval(updateCountdown, 60000);

// Сервис-воркер оставлен только для кэширования файлов сайта.
// Никакие данные каталога на сервер не отправляются.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
