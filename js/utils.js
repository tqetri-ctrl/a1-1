// DOM 없이 동작하는 순수 함수. 브라우저에서는 전역, Node 테스트에서는 module.exports로 사용한다.
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const resolveTheme = (stored, prefersDark) =>
  stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light';

const createCardHTML = (repo) => {
  const { name, description, language, stargazers_count: stars, html_url: url } = repo;
  return `<article class="card reveal">
    <h3>${escapeHtml(name)}</h3>
    <p>${escapeHtml(description || '설명이 없습니다.')}</p>
    <p class="card-meta">${escapeHtml(language || '언어 정보 없음')} · ★ ${Number(stars)}</p>
    <a href="${escapeHtml(url)}" target="_blank" rel="noopener">GitHub 보기 →</a>
  </article>`;
};

const getLanguages = (repos) => ['All', ...new Set(repos.map(({ language }) => language).filter(Boolean))];

const filterByLanguage = (repos, lang) => (lang === 'All' ? repos : repos.filter(({ language }) => language === lang));

// 비어 있는 저장소(size 0)와 코드가 없는 안내용 저장소는 목록에서 뺀다
const HIDDEN_REPOS = ['farmfarm'];
const visibleRepos = (repos) => repos.filter(({ name, size }) => size > 0 && !HIDDEN_REPOS.includes(name));

const filterCases = (cases, category) => (category === 'all' ? cases : cases.filter((item) => item.category === category));

const wrapIndex = (index, length) => ((index % length) + length) % length;

const validateContact = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = '이름을 입력해 주세요.';
  if (!email.trim()) errors.email = '이메일을 입력해 주세요.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = '이메일 형식이 올바르지 않습니다.';
  if (!message.trim()) errors.message = '메시지를 입력해 주세요.';
  return errors;
};

if (typeof module !== 'undefined') {
  module.exports = { escapeHtml, resolveTheme, createCardHTML, getLanguages, filterByLanguage, visibleRepos, validateContact, filterCases, wrapIndex };
}
