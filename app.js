// === ДАННЫЕ: ТОВАРЫ ===
const products = [
  // ФЕЙЕРВЕРКИ
  { id: 1, name: 'Салют "Звёздный дождь"', category: 'Фейерверки', desc: 'Яркие разноцветные залпы, высота до 30 м', price: '1 490 ₽', emoji: '🎆' },
  { id: 2, name: 'Фейерверк "Неоновый взрыв"', category: 'Фейерверки', desc: 'Мощные вспышки с неоновым свечением', price: '2 290 ₽', emoji: '🎇' },
  { id: 3, name: 'Римская свеча "Комета"', category: 'Фейерверки', desc: '8 залпов, чередование цветов', price: '890 ₽', emoji: '✨' },

  // ПЕТАРДЫ
  { id: 4, name: 'Петарды "Гром"', category: 'Петарды', desc: 'Набор 10 штук, мощный хлопок', price: '490 ₽', emoji: '💥' },
  { id: 5, name: 'Петарды "Мега"', category: 'Петарды', desc: 'Усиленный заряд, для открытых площадок', price: '690 ₽', emoji: '🔥' },

  // БЕНГАЛЬСКИЕ ОГНИ
  { id: 6, name: 'Бенгальские огни "Классик"', category: 'Бенгальские огни', desc: 'Набор 10 штук, горение 60 сек', price: '190 ₽', emoji: '🕯️' },
  { id: 7, name: 'Бенгальские огни "Неон"', category: 'Бенгальские огни', desc: 'Яркое цветное пламя, набор 6 шт', price: '250 ₽', emoji: '🌟' },
  { id: 8, name: 'Бенгальские огни "Гигант"', category: 'Бенгальские огни', desc: 'Увеличенный размер, горение 90 сек', price: '320 ₽', emoji: '⭐' },

  // ХЛОПУШКИ
  { id: 9, name: 'Хлопушка "Праздник"', category: 'Хлопушки', desc: 'Конфетти и серпантин, 40 см', price: '150 ₽', emoji: '🎉' },
  { id: 10, name: 'Хлопушка "Неон"', category: 'Хлопушки', desc: 'Светящееся конфетти в темноте', price: '220 ₽', emoji: '🎊' },
  { id: 11, name: 'Хлопушка "Макси"', category: 'Хлопушки', desc: 'Большой объём наполнения, 60 см', price: '290 ₽', emoji: '🥳' }
];

// === СОСТОЯНИЕ ===
let activeCategory = 'Все';
let favorites = JSON.parse(localStorage.getItem('nf_favorites') || '[]');

// === ЭЛЕМЕНТЫ ===
const grid = document.getElementById('productsGrid');
const favoritesGrid = document.getElementById('favoritesGrid');
const searchInput = document.getElementById('searchInput');
const categoriesEl = document.getElementById('categories');

// === РЕНДЕР ТОВАРОВ ===
function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const shown = products.filter(p => {
    const matchCat = activeCategory === 'Все' || p.category === activeCategory;
    const text = `${p.name} ${p.category} ${p.desc}`.toLowerCase();
    return matchCat && text.includes(query);
  });

  if (!shown.length) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><div class="empty-text">Ничего не найдено</div></div>';
    return;
  }

  grid.innerHTML = shown.map(p => cardHTML(p)).join('');
  bindFavButtons();
}

function cardHTML(p) {
  const isFav = favorites.includes(p.id);
  return `
    <article class="product-card">
      <div class="product-art">${p.emoji}</div>
      <button class="product-fav ${isFav ? 'on' : ''}" data-id="${p.id}">${isFav ? '★' : '☆'}</button>
      <div class="product-price">${p.price}</div>
      <div class="product-body">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <button class="product-add">Подробнее</button>
      </div>
    </article>`;
}

// === ИЗБРАННОЕ ===
function renderFavorites() {
  const favs = products.filter(p => favorites.includes(p.id));
  if (!favs.length) {
    favoritesGrid.innerHTML = '';
    return;
  }
  favoritesGrid.innerHTML = favs.map(p => cardHTML(p)).join('');
  bindFavButtons();
}

function toggleFav(id) {
  const idx = favorites.indexOf(id);
  if (idx === -1) favorites.push(id); else favorites.splice(idx, 1);
  localStorage.setItem('nf_favorites', JSON.stringify(favorites));
  renderProducts();
  renderFavorites();
}

function bindFavButtons() {
  document.querySelectorAll('.product-fav').forEach(btn => {
    btn.onclick = () => toggleFav(parseInt(btn.dataset.id));
  });
}

// === КАТЕГОРИИ ===
categoriesEl.addEventListener('click', e => {
  const btn = e.target.closest('.cat-btn');
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b === btn));
  renderProducts();
});

// === ПОИСК ===
searchInput.addEventListener('input', renderProducts);

// === ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК ===
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabName = btn.dataset.tab;
    // Скрыть все вкладки
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    // Показать нужную
    document.getElementById('tab-' + tabName).classList.add('active');
    // Обновить активную кнопку
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b === btn));
    // Прокрутить вверх
    window.scrollTo(0, 0);
    // Если открыли избранное — перерисовать
    if (tabName === 'favorites') renderFavorites();
  });
});

// === ПРОФИЛЬ: ДАННЫЕ TELEGRAM ===
function setupProfile() {
  let name = 'Гость';
  let handle = '@neonfire';
  let initials = 'NF';

  if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
    const user = tg.initDataUnsafe?.user;
    if (user) {
      const full = [user.first_name, user.last_name].filter(Boolean).join(' ');
      if (full) name = full;
      if (user.username) handle = '@' + user.username;
      initials = (user.first_name?.[0] || 'N') + (user.last_name?.[0] || 'F');
    }
  }

  document.getElementById('profileName').textContent = name;
  document.getElementById('profileHandle').textContent = handle;
  document.getElementById('profileAvatar').textContent = initials.toUpperCase();
}

// === СТАРТ ===
renderProducts();
setupProfile();
