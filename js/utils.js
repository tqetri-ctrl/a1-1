// DOM 없이 동작하는 순수 함수. 브라우저에서는 전역, Node 테스트에서는 module.exports로 사용한다.
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const resolveTheme = (stored, prefersDark) =>
  stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light';

// GitHub에 설명을 적지 않은 저장소에만 쓴다
const REPO_DESCRIPTIONS = { 'a1-2': '영화·드라마의 별점과 감상을 남기는 감상 기록 웹앱 (React·Supabase)' };

const createCardHTML = (repo) => {
  const { name, description, language, stargazers_count: stars, html_url: url } = repo;
  return `<article class="card reveal">
    <h3>${escapeHtml(name)}</h3>
    <p>${escapeHtml(description || REPO_DESCRIPTIONS[name] || '설명이 없습니다.')}</p>
    <p class="card-meta">${escapeHtml(language || '언어 정보 없음')} · ★ ${Number(stars)}</p>
    <a href="${escapeHtml(url)}" target="_blank" rel="noopener">GitHub 보기 →</a>
  </article>`;
};

const featuredCardHTML = ({ id, title, meta, highlight: { problem, action, result } }) => `<article class="card featured-card reveal">
    <p class="card-meta">${escapeHtml(meta)}</p>
    <h3>${escapeHtml(title)}</h3>
    <dl>
      <dt>문제</dt><dd>${escapeHtml(problem)}</dd>
      <dt>내가 한 일</dt><dd>${escapeHtml(action)}</dd>
      <dt>결과</dt><dd class="featured-result">${escapeHtml(result)}</dd>
    </dl>
    <a href="#case/${escapeHtml(id)}">사례 자세히 보기 →</a>
  </article>`;

const getLanguages = (repos) => ['All', ...new Set(repos.map(({ language }) => language).filter(Boolean))];

const filterByLanguage = (repos, lang) => (lang === 'All' ? repos : repos.filter(({ language }) => language === lang));

// 비어 있는 저장소(size 0)는 목록에서 뺀다
const visibleRepos = (repos) => repos.filter(({ size }) => size > 0);

// 앞에서부터 count개만 보이고, 남은 개수는 "더 보기" 버튼에 쓴다
const pageRepos = (repos, count) => ({ items: repos.slice(0, count), rest: Math.max(repos.length - count, 0) });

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
  module.exports = { escapeHtml, resolveTheme, createCardHTML, featuredCardHTML, getLanguages, filterByLanguage, visibleRepos, pageRepos, validateContact, filterCases, wrapIndex };
}
