const caseGrid = document.querySelector('#case-grid');
const caseFilters = document.querySelector('#case-filters');
const caseDialog = document.querySelector('#case-dialog');
const caseBody = document.querySelector('#case-body');
const caseState = { category: 'all', openedByClick: false };

const caseCardHTML = ({ id, badge, tags, title, summary }) => `<article class="case-card">
  <a href="#case/${id}">
    <span class="case-cover"><img src="images/cases/${id}.svg" alt="" loading="lazy"><span class="case-badge">${escapeHtml(badge)}</span></span>
    <span class="case-text">
      <span class="case-tags">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</span>
      <strong>${escapeHtml(title)}</strong>
      <span class="case-summary">${escapeHtml(summary)}</span>
      <span class="case-more">자세히 보기</span>
    </span>
  </a>
</article>`;

const compareHTML = ([label, before, after, unit]) => {
  // 주 단위는 큰 값이, 5점 척도는 5가, 나머지는 100이 막대의 끝이다
  const max = unit === '주' ? Math.max(before, after) : after <= 5 ? 5 : 100;
  return `<div class="compare-item">
    <h4>${escapeHtml(label)}</h4>
    <p><span>이전</span><meter min="0" max="${max}" value="${before}"></meter><b>${before}${unit}</b></p>
    <p><span>이후</span><meter min="0" max="${max}" value="${after}"></meter><b>${after}${unit}</b></p>
  </div>`;
};

const caseDetailHTML = (item) => `
  <header class="case-hero">
    <img src="images/cases/${item.id}.svg" alt="">
    <div>
      <p class="case-label">${escapeHtml(item.meta)}</p>
      <h2 id="case-title">${escapeHtml(item.title)}</h2>
      <p class="case-accent">${escapeHtml(item.accent)}</p>
    </div>
  </header>
  <section class="case-summary-box"><h3>요약</h3><p>${escapeHtml(item.overview)}</p></section>
  <h3 class="case-heading">진단과 과제</h3>
  <ul class="case-problems">${item.problems.map(([head, text]) => `<li><h4>${escapeHtml(head)}</h4><p>${escapeHtml(text)}</p></li>`).join('')}</ul>
  <h3 class="case-heading">${escapeHtml(item.approachTitle)}</h3>
  <ol class="case-steps">${item.steps.map(([head, text]) => `<li><h4>${escapeHtml(head)}</h4><p>${escapeHtml(text)}</p></li>`).join('')}</ol>
  <h3 class="case-heading">성과와 지표</h3>
  ${item.compare ? `<div class="compare">${item.compare.map(compareHTML).join('')}</div>` : ''}
  ${item.stats ? `<dl class="case-stats">${item.stats.map(([value, label]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>` : ''}
  ${item.images.length ? `<h3 class="case-heading">산출물</h3>
  <div class="case-images">${item.images.map(([path, alt]) => `<figure><img src="images/${path}.jpg" alt="${escapeHtml(alt)}"><figcaption>${escapeHtml(alt)}</figcaption></figure>`).join('')}</div>` : ''}
  <p class="case-back"><button type="button" class="button button-primary" data-close>목록으로 돌아가기</button></p>`;

const renderCases = () => {
  caseFilters.innerHTML = CASE_CATEGORIES.map(([key, label]) => `<button type="button" class="filter-btn${key === caseState.category ? ' active' : ''}" data-category="${key}" aria-pressed="${key === caseState.category}">${label}</button>`).join('');
  caseGrid.innerHTML = filterCases(CASES, caseState.category).map(caseCardHTML).join('');
};

const renderCaseDetail = () => {
  const item = CASES.find(({ id }) => location.hash === `#case/${id}`);
  if (!item) {
    if (caseDialog.open) caseDialog.close();
    return;
  }
  caseBody.innerHTML = caseDetailHTML(item);
  if (!caseDialog.open) caseDialog.showModal();
  caseDialog.scrollTop = 0;
};

caseFilters.addEventListener('click', ({ target }) => {
  const button = target.closest('[data-category]');
  if (!button) return;
  caseState.category = button.dataset.category;
  renderCases();
  caseFilters.querySelector(`[data-category="${caseState.category}"]`).focus();
});
caseGrid.addEventListener('click', ({ target }) => {
  if (target.closest('a')) caseState.openedByClick = true;
});
caseDialog.addEventListener('click', ({ target }) => {
  if (target.closest('[data-close]')) caseDialog.close();
});
// 버튼, ESC 어느 쪽으로 닫아도 주소를 맞춘다. 카드로 연 상세는 뒤로 가고, 주소로 바로 연 상세는 주소만 바꾼다.
caseDialog.addEventListener('close', () => {
  if (location.hash.startsWith('#case/')) {
    if (caseState.openedByClick) history.back();
    else history.replaceState(null, '', '#projects');
  }
  caseState.openedByClick = false;
});
window.addEventListener('hashchange', renderCaseDetail);

renderCases();
renderCaseDetail();
