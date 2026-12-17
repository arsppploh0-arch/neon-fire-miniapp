const products = [
  { id: 1, name: 'Салют «Звёздный дождь»', category: 'Фейерверки', desc: 'Разноцветные залпы, высота до 30 м', price: '1 490 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/5aa261ac9-b678-4721-b4ac-983d853cfc1f8824.png' },
  { id: 2, name: 'Фейерверк «Неоновый взрыв»', category: 'Фейерверки', desc: 'Мощные вспышки с неоновым свечением', price: '2 290 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/3aa261ac9-b678-4721-b4ac-983d853cfc1f4699.png' },
  { id: 3, name: 'Римская свеча «Комета»', category: 'Фейерверки', desc: '8 залпов, чередование цветов', price: '890 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/1aa261ac9-b678-4721-b4ac-983d853cfc1f3673.png' },
  { id: 4, name: 'Батарея «Pandora Box»', category: 'Фейерверки', desc: '9 залпов с мерцающими шарами', price: '1 990 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/3aa261ac9-b678-4721-b4ac-983d853cfc1f8894.png' },
  { id: 5, name: 'Петарды «Гром»', category: 'Петарды', desc: 'Набор 10 штук, мощный хлопок', price: '490 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/4aa261ac9-b678-4721-b4ac-983d853cfc1f8819.png' },
  { id: 6, name: 'Петарды «Мега»', category: 'Петарды', desc: 'Усиленный заряд, для открытых площадок', price: '690 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/2aa261ac9-b678-4721-b4ac-983d853cfc1f8940.png' },
  { id: 7, name: 'Бенгальские огни «Классик»', category: 'Бенгальские огни', desc: 'Набор 10 штук, горение 60 сек', price: '190 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/5aa261ac9-b678-4721-b4ac-983d853cfc1f9057.png' },
  { id: 8, name: 'Бенгальские огни «Неон»', category: 'Бенгальские огни', desc: 'Яркое цветное пламя, набор 6 шт', price: '250 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/3aa261ac9-b678-4721-b4ac-983d853cfc1f4436.png' },
  { id: 9, name: 'Бенгальские огни «Гигант»', category: 'Бенгальские огни', desc: 'Увеличенный размер, горение 90 сек', price: '320 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/2aa261ac9-b678-4721-b4ac-983d853cfc1f4868.png' },
  { id: 10, name: 'Хлопушка «Праздник»', category: 'Хлопушки', desc: 'Конфетти и серпантин, 40 см', price: '150 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/4aa261ac9-b678-4721-b4ac-983d853cfc1f3157.png' },
  { id: 11, name: 'Хлопушка «Неон»', category: 'Хлопушки', desc: 'Светящееся конфетти в темноте', price: '220 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/1aa261ac9-b678-4721-b4ac-983d853cfc1f7021.png' },
  { id: 12, name: 'Хлопушка «Макси»', category: 'Хлопушки', desc: 'Большой объём наполнения, 60 см', price: '290 ₽', img: 'https://image.qwenlm.ai/public_source/db15cf0c-ad9a-45b0-98a3-6ca8a6b4c136/3aa261ac9-b678-4721-b4ac-983d853cfc1f4781.png' }
];

let activeCategory = 'Все';
let favorites = JSON.parse(localStorage.getItem('nf_favorites') || '[]');

const grid = document.getElementById('productsGrid');
const favoritesGrid = document.getElementById('favoritesGrid');
const favoritesEmpty = document.getElementById('favoritesEmpty');
const searchInput = document.getElementById('searchInput');
const categoriesEl = document.getElementById('categories');

function cardHTML(p) {
  const isFav = favorites.includes(p.id);
  return `
    <article class="product-card">
      <div class="product-art">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.category}</span>
        <button class="product-fav ${isFav ? 'on' : ''}" data-id="${p.id}">${isFav ? '★' : '☆'}</button>
        <div class="product-price">${p.price}</div>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <button class="product-add">Подробнее</button>
      </div>
    </article>`;
}

function renderProducts() {
  const q = searchInput.value.trim().toLowerCase();
  const shown = products.filter(p => {
    const matchCat = activeCategory === 'Все' || p.category === activeCategory;
    const text = `${p.name} ${p.category} ${p.desc}`.toLowerCase();
    return matchCat && text.includes(q);
  });
  grid.innerHTML = shown.length
    ? shown.map(cardHTML).join('')
    : '<div class="empty-state"><div class="empty-icon">⌕</div><div class="empty-text">Ничего не найдено</div></div>';
  bindFav();
}

function renderFavorites() {
  const favs = products.filter(p => favorites.includes(p.id));
  favoritesGrid.innerHTML = favs.map(cardHTML).join('');
  favoritesEmpty.style.display = favs.length ? 'none' : 'block';
  bindFav();
  document.getElementById('statFavorites').textContent = favorites.length;
}

function toggleFav(id) {
  const i = favorites.indexOf(id);
  if (i === -1) favorites.push(id); else favorites.splice(i, 1);
  localStorage.setItem('nf_favorites', JSON.stringify(favorites));
  renderProducts();
  renderFavorites();
}

function bindFav() {
  document.querySelectorAll('.product-fav').forEach(b => {
    b.onclick = () => toggleFav(parseInt(b.dataset.id));
  });
}

categoriesEl.addEventListener('click', e => {
  const btn = e.target.closest('.cat-btn');
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b === btn));
  renderProducts();
});

searchInput.addEventListener('input', renderProducts);

function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  window.scrollTo(0, 0);
  if (name === 'favorites') renderFavorites();
}

function makeRipple(e, btn) {
  const r = document.createElement('span');
  r.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  r.style.width = r.style.height = size + 'px';
  r.style.left = (e.clientX - rect.left - size / 2) + 'px';
  r.style.top = (e.clientY - rect.top - size / 2) + 'px';
  btn.appendChild(r);
  setTimeout(() => r.remove(), 600);
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    makeRipple(e, btn);
    switchTab(btn.dataset.tab);
  });
});

document.querySelectorAll('[data-goto]').forEach(b => {
  b.addEventListener('click', () => switchTab(b.dataset.goto));
});

function setupProfile() {
  let name = 'Гость', handle = '@neonfire', initials = 'NF';
  if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.ready(); tg.expand();
    const u = tg.initDataUnsafe?.user;
    if (u) {
      const full = [u.first_name, u.last_name].filter(Boolean).join(' ');
      if (full) name = full;
      if (u.username) handle = '@' + u.username;
      initials = ((u.first_name?.[0] || 'N') + (u.last_name?.[0] || 'F')).toUpperCase();
    }
  }
  document.getElementById('profileName').textContent = name;
  document.getElementById('profileHandle').textContent = handle;
  document.getElementById('profileAvatar').textContent = initials;
  document.getElementById('statViewed').textContent = products.length;
}

renderProducts();
renderFavorites();
setupProfile();
