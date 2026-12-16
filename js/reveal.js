document.documentElement.classList.add('js');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      revealObserver.unobserve(target);
    });
  },
  { threshold: 0.2 },
);

const observeReveal = (elements) => elements.forEach((element) => revealObserver.observe(element));

// 화면보다 훨씬 긴 블록(이력 타임라인)은 threshold 0.2를 채우지 못할 수 있어 .reveal을 붙이지 않는다.
observeReveal(document.querySelectorAll('.reveal'));

const typingTarget = document.querySelector('#typing-target');

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fullText = typingTarget.textContent;
  let length = 0;
  typingTarget.textContent = '';
  const timer = setInterval(() => {
    length += 1;
    typingTarget.textContent = fullText.slice(0, length);
    if (length >= fullText.length) clearInterval(timer);
  }, 90);
}
