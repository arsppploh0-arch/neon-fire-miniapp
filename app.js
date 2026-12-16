
const products = [
  {
    name: 'Фейерверки',
    category: 'Фейерверки',
    desc: 'Информация о категории и праздничных эффектах.',
    mark: '✦'
  },
  {
    name: 'Петарды',
    category: 'Петарды',
    desc: 'Информационная карточка категории.',
    mark: 'NF'
  },
  {
    name: 'Бенгальские огни',
    category: 'Бенгальские огни',
    desc: 'Описание продукции и правил безопасного обращения.',
    mark: '✧'
  },
  {
    name: 'Хлопушки',
    category: 'Хлопушки',
    desc: 'Информация о праздничной продукции.',
    mark: '★'
  }
];

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');

let activeCategory = 'Все';

function render() {
  const query = searchInput.value.trim().toLowerCase();

  const shown = products.filter(product => {
    const matchesCategory =
      activeCategory === 'Все' ||
      product.category === activeCategory;

    const searchableText =
      `${product.name} ${product.category} ${product.desc}`.toLowerCase();

    return matchesCategory && searchableText.includes(query);
  });

  if (!shown.length) {
    grid.innerHTML = '<p class="muted">Ничего не найдено.</p>';
    return;
  }

  grid.innerHTML = shown.map(product => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${product.mark}</div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
      </div>
    </article>
  `).join('');
}

searchInput.addEventListener('input', render);

document.getElementById('categoryChips').addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');

  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll('.chip').forEach(chip => {
    chip.classList.toggle('active', chip === button);
  });

  render();
});

document.querySelectorAll('.nav-item[data-target]').forEach(button => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.target);

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('selected', item === button);
    });
  });
});

document.querySelector('[data-scroll]').addEventListener('click', () => {
  document.getElementById('catalog').scrollIntoView({
    behavior: 'smooth'
  });
});

document.getElementById('profileShortcut').addEventListener('click', () => {
  document.getElementById('profile').scrollIntoView({
    behavior: 'smooth'
  });
});

render();

// Подключение Telegram Mini App
if (window.Telegram && window.Telegram.WebApp) {
  const tg = window.Telegram.WebApp;

  tg.ready();
  tg.expand();

  const user = tg.initDataUnsafe?.user;

  if (user) {
    const fullName = [user.first_name, user.last_name]
      .filter(Boolean)
      .join(' ');

    document.getElementById('userName').textContent =
      fullName || 'Пользователь Telegram';

    document.getElementById('userHandle').textContent =
      user.username ? '@' + user.username : 'Профиль Telegram';
  }
}
