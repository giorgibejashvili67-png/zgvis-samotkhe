// Mobile menu toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

if (burger) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    burger.classList.toggle('open');
  });
}

// Menu tabs
const tabs = document.querySelectorAll('.tab-btn');
const menuGrid = document.getElementById('menu-grid') ?? document.getElementById('menu-grid-full');

tabs.forEach(tab => {
  tab.addEventListener('click', async () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const category = tab.dataset.category;
    await loadMenuItems(category);
  });
});

async function loadMenuItems(category = 'main') {
  try {
    const res = await fetch(`/api/menu?category=${category}`);
    const items = await res.json();

    if (!menuGrid) return;

    menuGrid.innerHTML = items.map(item => `
      <div class="menu-item">
        <div class="menu-item-info">
          <div class="menu-item-name">${item[`name_${currentLang}`] || item.name_ka}</div>
          <div class="menu-item-desc">${item[`desc_${currentLang}`] || item.desc_ka}</div>
        </div>
        <div class="menu-price">${item.price} ₾</div>
      </div>
    `).join('');
  } catch (err) {
    console.error('მენიუს ჩატვირთვის შეცდომა:', err);
  }
}

// Reservation form
const reservationForm = document.getElementById('reservation-form');

if (reservationForm) {
  reservationForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
      name: document.getElementById('res-name').value,
      phone: document.getElementById('res-phone').value,
      date: document.getElementById('res-date').value,
      time: document.getElementById('res-time').value,
      guests: document.getElementById('res-guests').value,
      comment: document.getElementById('res-comment').value,
    };

    const btn = reservationForm.querySelector('.form-submit');
    btn.disabled = true;

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        showMessage(t('reservation.success'), 'success');
        reservationForm.reset();
      } else {
        showMessage(t('reservation.error'), 'error');
      }
    } catch (err) {
      showMessage(t('reservation.error'), 'error');
    } finally {
      btn.disabled = false;
    }
  });
}

function showMessage(msg, type) {
  const existing = document.getElementById('form-message');
  if (existing) existing.remove();

  const div = document.createElement('div');
  div.id = 'form-message';
  div.className = `form-message ${type}`;
  div.textContent = msg;
  reservationForm.appendChild(div);

  setTimeout(() => div.remove(), 4000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// Load menu on page load
document.addEventListener('DOMContentLoaded', () => {
  if (menuGrid) loadMenuItems('main');
});