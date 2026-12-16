const SLIDE_INTERVAL = 4000;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.slider').forEach((slider) => {
  const track = slider.querySelector('.slides');
  const slides = [...track.children];
  const counter = slider.querySelector('.slide-count');
  const playButton = slider.querySelector('[data-play]');
  const state = { index: 0, isPlaying: !reduceMotion, isHeld: false };

  const render = () => {
    counter.textContent = `${state.index + 1} / ${slides.length}`;
    playButton.textContent = state.isPlaying ? '일시정지' : '자동 넘김';
    playButton.setAttribute('aria-pressed', String(!state.isPlaying));
  };
  const goTo = (index) => {
    state.index = wrapIndex(index, slides.length);
    track.scrollTo({ left: slides[state.index].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    render();
  };
  // 여러 장이 함께 보이면 끝에 닿은 다음에는 처음으로 돌아간다
  const next = () => {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    goTo(atEnd ? 0 : state.index + 1);
  };

  slider.querySelector('[data-prev]').addEventListener('click', () => goTo(state.index - 1));
  slider.querySelector('[data-next]').addEventListener('click', () => goTo(state.index + 1));
  playButton.addEventListener('click', () => {
    state.isPlaying = !state.isPlaying;
    render();
  });
  // 손가락이나 트랙패드로 넘긴 위치를 번호에 반영한다
  track.addEventListener('scrollend', () => {
    const distance = slides.map((slide) => Math.abs(slide.offsetLeft - track.scrollLeft));
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    if (!atEnd) state.index = distance.indexOf(Math.min(...distance));
    render();
  });
  ['mouseenter', 'focusin', 'touchstart'].forEach((type) => track.addEventListener(type, () => { state.isHeld = true; }, { passive: true }));
  ['mouseleave', 'focusout', 'touchend'].forEach((type) => track.addEventListener(type, () => { state.isHeld = false; }));

  setInterval(() => {
    const { top, bottom } = track.getBoundingClientRect();
    const onScreen = bottom > 0 && top < window.innerHeight;
    if (state.isPlaying && !state.isHeld && onScreen && !document.querySelector('dialog[open]')) next();
  }, SLIDE_INTERVAL);
  render();
});
