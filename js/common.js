// Apply saved theme before paint to avoid flash
(function () {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.dataset.theme = saved;
})();

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
}

let menuOpen = false;
function toggleMenu() {
  menuOpen = !menuOpen;
  document.querySelector('header').classList.toggle('mobile-nav-open', menuOpen);
}

// Mark the current page's nav link as active
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('a.nav-btn').forEach(function (a) {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();
