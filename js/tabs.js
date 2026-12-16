const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.timeline');
const tabState = { active: 'work' };

const renderTabs = () => {
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === tabState.active;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  tabPanels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tabState.active;
  });
};

tabButtons.forEach((button) =>
  button.addEventListener('click', () => {
    tabState.active = button.dataset.tab;
    renderTabs();
  }),
);
