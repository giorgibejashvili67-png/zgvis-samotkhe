const ADMIN_PASSWORD = 'Giorgi2004'; 

const loginScreen = document.getElementById('login-screen');
const dashboard = document.getElementById('dashboard');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const passwordInput = document.getElementById('admin-password');
const loginError = document.getElementById('login-error');

// შემოწმება — უკვე შესული ხართ?
if (sessionStorage.getItem('admin-logged-in') === 'true') {
  showDashboard();
}

loginBtn.addEventListener('click', login);
passwordInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') login();
});

function login() {
  if (passwordInput.value === ADMIN_PASSWORD) {
    sessionStorage.setItem('admin-logged-in', 'true');
    showDashboard();
  } else {
    loginError.textContent = 'არასწორი პაროლი';
    passwordInput.value = '';
  }
}

logoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem('admin-logged-in');
  location.reload();
});

function showDashboard() {
  loginScreen.style.display = 'none';
  dashboard.style.display = 'block';
  loadReservations();
}

async function loadReservations() {
  try {
    const res = await fetch('/api/reservations');
    const data = await res.json();
    const reservations = data.reservations || [];

    document.getElementById('total-count').textContent = reservations.length;

    const today = new Date().toISOString().split('T')[0];
    const todayCount = reservations.filter(r => r.date === today).length;
    document.getElementById('today-count').textContent = todayCount;

    const tbody = document.getElementById('reservations-body');

    if (reservations.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-row">ჯავშნები არ მოიძებნა</td></tr>';
      return;
    }

    tbody.innerHTML = reservations.map(r => `
      <tr>
        <td>${r.name}</td>
        <td>${r.phone}</td>
        <td>${r.date}</td>
        <td>${r.time}</td>
        <td>${r.guests}</td>
        <td>${r.comment || '—'}</td>
      </tr>
    `).join('');
  } catch (err) {
    console.error('ჯავშნების ჩატვირთვის შეცდომა:', err);
  }
}