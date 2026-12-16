const themeButton = document.querySelector('#theme-toggle');
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const readStoredTheme = () => {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null; // 저장소가 차단된 환경
  }
};

const themeState = { theme: resolveTheme(readStoredTheme(), darkQuery.matches) };

const renderTheme = () => {
  const isDark = themeState.theme === 'dark';
  document.documentElement.dataset.theme = themeState.theme;
  themeButton.textContent = isDark ? '☀' : '☾';
  themeButton.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

themeButton.addEventListener('click', () => {
  themeState.theme = themeState.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', themeState.theme);
  } catch {
    // 저장할 수 없으면 이번 방문에서만 유지한다
  }
  renderTheme();
});

darkQuery.addEventListener('change', ({ matches }) => {
  if (readStoredTheme()) return;
  themeState.theme = matches ? 'dark' : 'light';
  renderTheme();
});

renderTheme();
