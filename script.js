const STORE_URL = 'https://shopee.co.id/eliahrahayu#product_list';
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('show');
  menuToggle.textContent = nav.classList.contains('show') ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('show'); menuToggle.textContent = '☰';
}));

const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('alice-fleur-theme') === 'dark') document.body.classList.add('dark');
function updateThemeIcon() { themeToggle.textContent = document.body.classList.contains('dark') ? '☀' : '☾'; }
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('alice-fleur-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  updateThemeIcon();
});

// Filter produk berdasarkan kelompok.
const filterButtons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.product-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(b => b.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  cards.forEach(card => { card.style.display = category === 'all' || card.dataset.category === category ? '' : 'none'; });
}));

// Modal detail produk dengan tautan Shopee masing-masing.
const modal = document.getElementById('productModal');
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
document.querySelectorAll('.quick-view').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.product-card');
  document.getElementById('modalTitle').textContent = card.dataset.name;
  document.getElementById('modalDesc').textContent = card.dataset.desc;
  document.getElementById('modalPrice').textContent = card.querySelector('.product-info>b').textContent;
  document.getElementById('orderButton').href = card.dataset.url;
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
}));
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Galeri produk dapat digeser dengan tombol.
const track = document.getElementById('galleryTrack');
document.getElementById('prevSlide').addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * .75, behavior: 'smooth' }));
document.getElementById('nextSlide').addEventListener('click', () => track.scrollBy({ left: track.clientWidth * .75, behavior: 'smooth' }));

// Pilihan produk pada panel kontak membuka halaman produk yang sesuai di Shopee.
document.getElementById('shopFromForm').addEventListener('click', () => {
  const selected = document.getElementById('giftType').value;
  const card = [...cards].find(item => item.dataset.name === selected || (selected === 'Buket Snack Jumbo' && item.dataset.name.startsWith('Buket Snack Jumbo')));
  const status = document.getElementById('formStatus');
  if (card) {
    status.textContent = `Membuka ${selected} di toko Shopee Alice Fleur. Momen pilihan: ${document.getElementById('occasion').value}.`;
    window.open(card.dataset.url, '_blank', 'noopener');
  } else {
    window.open(STORE_URL, '_blank', 'noopener');
  }
});
