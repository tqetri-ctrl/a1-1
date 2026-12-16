const HEADER_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;

const header = document.querySelector('.site-header');
const menu = document.querySelector('#nav-menu');
const menuButton = document.querySelector('#menu-toggle');
const scrollTopButton = document.querySelector('#scroll-top');
const navState = { isOpen: false };

const renderMenu = () => {
  menu.classList.toggle('active', navState.isOpen);
  menuButton.setAttribute('aria-expanded', String(navState.isOpen));
  menuButton.setAttribute('aria-label', navState.isOpen ? '메뉴 닫기' : '메뉴 열기');
  menuButton.textContent = navState.isOpen ? '✕' : '☰';
};

const setMenu = (isOpen) => {
  navState.isOpen = isOpen;
  renderMenu();
};

menuButton.addEventListener('click', () => setMenu(!navState.isOpen));
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', ({ key }) => {
  if (key === 'Escape') setMenu(false);
});

const handleScroll = () => {
  header.classList.toggle('scrolled', window.scrollY >= HEADER_THRESHOLD);
  scrollTopButton.classList.toggle('visible', window.scrollY >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll, { passive: true });
scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
handleScroll();
