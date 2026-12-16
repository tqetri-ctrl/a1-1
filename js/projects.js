const REPOS_URL = 'https://api.github.com/users/tqetri-ctrl/repos?sort=updated&per_page=100';

const filterBox = document.querySelector('#project-filters');
const statusBox = document.querySelector('#project-status');
const listBox = document.querySelector('#project-list');
const moreBox = document.querySelector('#project-more');
const PAGE_SIZE = 6;
const projectState = { status: 'idle', repos: [], filter: 'All', shown: PAGE_SIZE };

const renderProjects = () => {
  const { status, repos, filter, shown } = projectState;
  statusBox.innerHTML = '';
  statusBox.classList.remove('status-error');
  listBox.innerHTML = '';
  filterBox.innerHTML = '';
  moreBox.innerHTML = '';

  if (status === 'loading') {
    statusBox.innerHTML = '<span class="spinner" aria-hidden="true"></span><p>로딩 중...</p>';
  } else if (status === 'error') {
    statusBox.classList.add('status-error');
    statusBox.innerHTML = '<p>프로젝트를 불러올 수 없습니다</p><button type="button" class="button">다시 시도</button>';
    statusBox.querySelector('button').addEventListener('click', loadProjects);
  } else if (status === 'empty') {
    statusBox.innerHTML = '<p>표시할 프로젝트가 없습니다</p>';
  } else if (status === 'success') {
    filterBox.innerHTML = getLanguages(repos)
      .map((lang) => {
        const isActive = lang === filter;
        return `<button type="button" class="filter-btn${isActive ? ' active' : ''}" data-lang="${escapeHtml(lang)}" aria-pressed="${isActive}">${escapeHtml(lang)}</button>`;
      })
      .join('');
    filterBox.querySelectorAll('button').forEach((button) =>
      button.addEventListener('click', () => {
        projectState.filter = button.dataset.lang;
        projectState.shown = PAGE_SIZE;
        renderProjects();
        filterBox.querySelector('.active').focus();
      }),
    );
    const { items, rest } = pageRepos(filterByLanguage(repos, filter), shown);
    listBox.innerHTML = items.map(createCardHTML).join('');
    observeReveal(listBox.querySelectorAll('.reveal'));
    if (rest) {
      moreBox.innerHTML = `<button type="button" class="button">더 보기 (${rest}개 남음)</button>`;
      moreBox.querySelector('button').addEventListener('click', showMore);
    }
  }
};

function showMore() {
  const before = projectState.shown;
  projectState.shown += PAGE_SIZE;
  renderProjects();
  const cards = [...listBox.children];
  cards.slice(0, before).forEach((card) => card.classList.add('visible')); // 이미 본 카드는 다시 나타나는 효과를 주지 않는다
  cards[before]?.querySelector('a').focus({ preventScroll: true });
}

async function loadProjects() {
  if (projectState.status === 'loading') return; // 진행 중이면 다시 요청하지 않는다 (인증 없는 호출은 시간당 60회 제한)
  projectState.status = 'loading';
  renderProjects();

  try {
    const response = await fetch(REPOS_URL);
    if (!response.ok) throw new Error(`GitHub API ${response.status}`); // 403(레이트 리밋) 포함
    const repos = visibleRepos(await response.json());
    projectState.repos = repos;
    projectState.status = repos.length ? 'success' : 'empty';
  } catch (error) {
    console.warn(error);
    projectState.status = 'error';
  }
  renderProjects();
}

loadProjects();
