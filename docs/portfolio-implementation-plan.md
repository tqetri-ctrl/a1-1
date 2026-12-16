# 자기소개 포트폴리오 웹페이지 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 순수 HTML/CSS/JavaScript로 반응형 포트폴리오 1페이지를 만들고 GitHub Pages에 배포한다.

**Architecture:** `index.html` 한 장, `css/style.css` 하나, 기능별 JS 파일. DOM이 필요 없는 로직(검증, 카드 HTML 생성, 필터)은 `js/utils.js`의 순수 함수로 분리해 Node 내장 테스트로 검증하고, DOM 동작은 브라우저에서 확인한다. 모든 기능은 "이벤트 → 상태 객체 변경 → render 함수" 순서로 작성한다.

**Tech Stack:** HTML5, CSS3, JavaScript(ES2020+), Node 24 `node:test`(개발용, 설치할 패키지 없음), VS Code Live Server, GitHub Pages

**Spec:** 미션 "나를 소개하는 웹페이지 처음부터 만들기" (필수, 80시간). 요구사항 전체는 이 문서 끝의 [요구사항 추적표](#요구사항-추적표)에 항목별로 옮겨 두었다.

## Global Constraints

- React, Vue, jQuery, Bootstrap, Tailwind 등 외부 라이브러리 금지. 아이콘(Font Awesome)과 웹 폰트(Google Fonts)만 허용
- `var` 금지, `const`/`let`만 사용
- HTML에 `onclick` 금지, `addEventListener` 사용
- `style="..."` 인라인 스타일 금지 (JS가 만드는 HTML 포함, `element.style`도 쓰지 않고 클래스로 제어)
- 모든 `<script>`는 `defer` 속성
- 모바일 퍼스트, 브레이크포인트 `768px`, `1024px`
- 기준값: 스크롤 탑 버튼 `300px`, 헤더 배경 변경 `60px`, Intersection Observer threshold `0.2`
- 모든 경로는 상대 경로 (배포 주소가 `/a1-1/` 하위)
- 최신 Chrome에서 정상 동작
- UI 완성도보다 "이벤트 → 상태 → 렌더링" 흐름이 우선
- 페이지에 이메일 주소 등 개인정보를 임의로 넣지 않는다

## 시작 전에 정할 값

| 값 | 기본값 | 비고 |
|---|---|---|
| GitHub 아이디 | `tqetri-ctrl` | 원격 저장소 기준. 공개 저장소 10개 확인 |
| 배포 URL | `https://tqetri-ctrl.github.io/a1-1/` | 저장소가 public이라 Pages 사용 가능 |
| 표시 이름, 자기소개 문구, 기술 스택 | 본인 입력 | 구현 전 확정 |
| 프로필 사진 | `images/profile.jpg` | 없으면 직접 만든 `images/profile.svg` 사용 |
| 소셜 링크 | GitHub | LinkedIn은 주소가 있을 때만 |

## 파일 구조

```
index.html               시맨틱 마크업
css/style.css            변수, 다크 테마, 레이아웃, 반응형, 효과
js/utils.js              순수 함수 (브라우저 전역 + Node export)
js/theme.js              다크 모드
js/nav.js                햄버거, 헤더 색 변경, 스크롤 탑
js/reveal.js             스크롤 애니메이션, 타이핑 효과
js/projects.js           GitHub API, 상태 렌더링, 필터
js/form.js               폼 검증과 전송
images/                  프로필, screenshots/
tests/utils.test.js      node:test
docs/learning-notes.md   과제 목표 6개에 대한 설명
.vscode/extensions.json  Live Server 추천
README.md
```

classic script를 `defer`로 순서대로 불러온다(`utils.js`가 첫 번째). 파일들이 전역 범위를 공유하므로 최상위 이름이 겹치지 않게 한다.

## 상태 → 렌더링 흐름

| 흐름 | 이벤트 | 상태 | 렌더 함수 |
|---|---|---|---|
| 테마 | 토글 `click` | `themeState.theme: 'light'\|'dark'` | `renderTheme()` |
| 프로젝트 | 로드, 재시도 `click` | `projectState.status: 'loading'\|'success'\|'error'\|'empty'`, `repos` | `renderProjects()` |
| 필터 | 필터 `click` | `projectState.filter: string` (`'All'` 기본) | `renderProjects()` |
| 폼 | `input`, `submit` | `formState.values`, `errors`, `status` | `renderForm()` |
| 메뉴 | 햄버거 `click` | `navState.isOpen: boolean` | `renderMenu()` |

## Review Focus

1. 저장소의 `description`, `language`가 `null` → 화면에 "null" 없이 대체 문구 표시 (Task 6)
2. 저장소 이름/설명에 `<`, `"` 등 포함 → 태그로 실행되지 않고 글자로 표시 (Task 6)
3. `localStorage` 차단 또는 엉뚱한 저장값 → 오류 없이 시스템 설정/라이트로 동작 (Task 3)
4. 403, 네트워크 끊김 → 에러 UI + 재시도. 로딩 중 중복 호출 없음 (Task 6)
5. 카드가 많아 섹션이 화면보다 5배 이상 길면 섹션 단위 threshold 0.2는 영원히 충족되지 않음 → 섹션이 아닌 제목/카드 같은 작은 블록을 관찰 (Task 5)

---

## 일정 (80시간)

| Task | 내용 | 시간 |
|---|---|---|
| 0 | 웹 기초 학습, 환경 구성 | 12 |
| 1 | HTML 시맨틱 구조 | 8 |
| 2 | CSS 레이아웃/반응형 | 14 |
| 3 | 다크 모드 | 6 |
| 4 | 내비게이션 인터랙션 | 7 |
| 5 | 스크롤 애니메이션 | 4 |
| 6 | GitHub API | 10 |
| 7 | 폼 UX | 6 |
| 8 | 보너스 | 6 |
| 9 | 배포, README, 학습 정리, 최종 검증 | 7 |

---

### Task 0: 환경 구성

**Files:** Create `.vscode/extensions.json`, `css/style.css`, `js/*.js`, `images/`, `tests/`

- [ ] 작업 브랜치 `feature/portfolio` 생성
- [ ] 위 파일 구조의 빈 파일 생성. `.vscode/extensions.json`에 `ritwickdey.LiveServer` 추천 등록
- [ ] VS Code에서 Live Server 설치 후 "Go Live"로 `index.html`이 열리고 저장 시 새로고침되는지 확인
- [ ] 커밋 `chore: scaffold project`

### Task 1: HTML 시맨틱 구조

**Files:** Create `index.html`, `images/profile.svg`

**Interfaces (이후 Task가 쓰는 선택자):**
- 섹션 id: `#hero #about #skills #projects #contact`
- 헤더: `.site-header`, `#nav-menu`, `#menu-toggle`(`aria-expanded`, `aria-controls="nav-menu"`), `#theme-toggle`
- 프로젝트: `#project-filters`, `#project-status`(`aria-live="polite"`), `#project-list`
- 폼: `#contact-form`(`novalidate`), `#name #email #message`, `#name-error #email-error #message-error`, `#form-success`
- 기타: `#scroll-top`, `#typing-target`, `.reveal`

- [ ] `<header><nav>`, `<main>` 안에 `<section>` 5개, `<footer>` 작성. Skills 항목과 프로젝트 카드는 목록/`<article>`
- [ ] Hero: 인사말 + CTA 2개(`href="#projects"`, `href="#contact"`)
- [ ] About: 소개글 + 프로필 이미지(내용을 설명하는 `alt`)
- [ ] Nav에 5개 섹션 앵커 링크, Footer에 `© 2026 <이름>`과 소셜 링크
- [ ] 입력마다 `<label for>`와 `id` 일치, 각 입력에 `aria-describedby="<id>-error"`
- [ ] `<head>`에 viewport meta, `css/style.css`, 6개 스크립트를 `defer`로 연결 (`utils, theme, nav, reveal, projects, form` 순서)
- [ ] 확인: W3C validator의 오류 0, `Grep`으로 `onclick|style=` 결과 0
- [ ] 커밋 `feat: add semantic markup`

### Task 2: CSS 레이아웃과 반응형

**Files:** Modify `css/style.css`

**Interfaces (JS가 토글하는 클래스):** `#nav-menu.active`, `.site-header.scrolled`, `#scroll-top.visible`, `.reveal.visible`, `.input-invalid`, `.filter-btn.active`

- [ ] `:root`에 색상(`--color-bg, --color-surface, --color-text, --color-muted, --color-accent, --color-error`), 폰트(`--font-base`), 간격(`--space-1`~`--space-5`) 정의. `[data-theme="dark"]`에서 색상 재정의
- [ ] 기본(모바일) 스타일: `nav`는 Flexbox `justify-content: space-between`, 메뉴는 숨기고 `.active`일 때 표시, 햄버거 표시
- [ ] `#project-list`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))`
- [ ] `@media (min-width: 768px)`: 메뉴 가로 배치, 햄버거 숨김, About 2단
- [ ] `@media (min-width: 1024px)`: 본문 최대 폭과 여백, Hero 확대
- [ ] 버튼/카드에 `hover` + `transition`, 카드에 `box-shadow`
- [ ] `html { scroll-behavior: smooth }`, 섹션에 `scroll-margin-top`(고정 헤더 높이), `prefers-reduced-motion`이면 애니메이션 해제
- [ ] 스피너 `.spinner` 키프레임 애니메이션
- [ ] 확인: 브라우저 폭 375 / 768 / 1024 / 1440에서 가로 스크롤 없음
- [ ] 커밋 `feat: add responsive styles`

### Task 3: 다크 모드 (보너스: 시스템 설정 감지 포함)

**Files:** Modify `js/utils.js`, `js/theme.js`; Create `tests/utils.test.js`

**Interfaces:**
- Produces: `resolveTheme(stored: string|null, prefersDark: boolean): 'light'|'dark'`
- `utils.js` 끝: `if (typeof module !== 'undefined') module.exports = { ... }`
- localStorage key `'theme'`, 적용 위치 `document.documentElement.dataset.theme`

- [ ] 실패하는 테스트 작성

```js
const test = require('node:test');
const assert = require('node:assert');
const u = require('../js/utils.js');

test('resolveTheme', () => {
  assert.equal(u.resolveTheme('dark', false), 'dark');
  assert.equal(u.resolveTheme('light', true), 'light');
  assert.equal(u.resolveTheme(null, true), 'dark');
  assert.equal(u.resolveTheme('purple', false), 'light');
});
```

- [ ] `node --test` 실행 → FAIL
- [ ] `resolveTheme` 구현, `theme.js`에 `themeState`, `renderTheme()`, 토글 핸들러 작성. `localStorage` 읽기/쓰기는 `try/catch`. `matchMedia('(prefers-color-scheme: dark)')`의 `change`는 저장값이 없을 때만 반영. 버튼 `aria-label`과 아이콘 갱신
- [ ] `node --test` → PASS. 브라우저에서 토글 후 새로고침해도 유지되는지 확인
- [ ] 커밋 `feat: add dark mode`

### Task 4: 햄버거 메뉴, 헤더 스타일, 스크롤 탑, 부드러운 스크롤

**Files:** Modify `js/nav.js`

- [ ] `navState.isOpen`, `renderMenu()`: `classList.toggle('active', isOpen)`, `aria-expanded` 갱신
- [ ] 햄버거 `click`으로 열고 닫기. 메뉴 링크 `click`(`querySelectorAll` + `forEach`)이면 닫기
- [ ] `scroll` 이벤트: `scrollY >= 60`이면 `.scrolled`, `scrollY >= 300`이면 `#scroll-top.visible`. 로드 직후에도 1회 실행
- [ ] `#scroll-top` 클릭 → `window.scrollTo({ top: 0, behavior: 'smooth' })`
- [ ] 확인: 59/60px, 299/300px 경계, 모바일에서 열기·닫기·링크 이동
- [ ] 커밋 `feat: add navigation interactions`

### Task 5: 스크롤 애니메이션 (보너스: 타이핑 효과 포함)

**Files:** Modify `js/reveal.js`, `index.html`, `css/style.css`

**Interfaces:** Produces: `observeReveal(elements: Iterable<Element>): void` (Task 6이 카드 렌더 후 호출)

- [ ] `IntersectionObserver` threshold `0.2`, 보이면 `.visible` 추가 후 `unobserve`
- [ ] `.reveal`은 섹션 전체가 아니라 섹션 제목, About 블록, 스킬 항목, 폼, 카드에 붙인다
- [ ] 타이핑: `#typing-target`에 `textContent`로 한 글자씩 추가. reduced-motion이면 즉시 전체 표시. HTML에는 원문을 넣어 두어 JS 실패 시에도 보이게 한다
- [ ] 확인: 375px 폭에서 모든 블록이 스크롤하면 나타남
- [ ] 커밋 `feat: add reveal and typing effects`

### Task 6: GitHub API 연동 (보너스: 언어 필터 포함)

**Files:** Modify `js/utils.js`, `js/projects.js`, `tests/utils.test.js`

**Interfaces:**
- Consumes: `observeReveal`
- Produces: `escapeHtml(value: string): string`, `createCardHTML(repo): string`, `getLanguages(repos): string[]`(첫 항목 `'All'`, 중복·null 제외), `filterByLanguage(repos, lang): repo[]`
- 요청: `https://api.github.com/users/tqetri-ctrl/repos?sort=updated&per_page=100`

- [ ] 실패하는 테스트 추가

```js
const repo = { name: '<b>x</b>', description: null, language: null,
  stargazers_count: 3, html_url: 'https://github.com/a/b' };

test('createCardHTML', () => {
  const html = u.createCardHTML(repo);
  assert.ok(html.startsWith('<article'));
  assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;'));
  assert.ok(!html.includes('null'));
  assert.ok(html.includes('설명이 없습니다'));
});

test('language filter', () => {
  const repos = [{ language: 'CSS' }, { language: null }, { language: 'CSS' }];
  assert.deepEqual(u.getLanguages(repos), ['All', 'CSS']);
  assert.equal(u.filterByLanguage(repos, 'CSS').length, 2);
  assert.equal(u.filterByLanguage(repos, 'All').length, 3);
});
```

- [ ] `node --test` → FAIL, 구현 후 PASS. `createCardHTML`은 구조분해 할당 + 템플릿 리터럴, 링크에 `rel="noopener"`
- [ ] `loadProjects()`: `async` + `try/catch`. `response.ok`가 아니면(403 포함) throw. 이미 로딩 중이면 return. 결과 0개면 `empty`
- [ ] `renderProjects()`: 상태별 문구
  - loading: 스피너 + `로딩 중...`
  - error: `프로젝트를 불러올 수 없습니다` + `다시 시도` 버튼 (`addEventListener`)
  - empty: `표시할 프로젝트가 없습니다`
  - success: `filterByLanguage(...).map(createCardHTML).join('')`를 `innerHTML`에 넣고 `observeReveal`
- [ ] 필터 버튼을 `getLanguages`로 생성, 클릭 → `projectState.filter` 변경 → 렌더
- [ ] 브라우저에서 4상태 확인: 정상 / DevTools "Offline" 후 재시도 / Network "Block request URL" / 빈 상태는 아이디를 저장소 없는 계정으로 잠시 바꾸거나 응답을 `[]`로 임시 교체 후 원복. 반복 새로고침 금지(시간당 60회)
- [ ] 커밋 `feat: render GitHub projects`

### Task 7: 문의 폼

**Files:** Modify `js/utils.js`, `js/form.js`, `tests/utils.test.js`

**Interfaces:** Produces: `validateContact({ name, email, message }): { name?: string, email?: string, message?: string }`

- [ ] 실패하는 테스트 추가

```js
test('validateContact', () => {
  const empty = u.validateContact({ name: ' ', email: '', message: '' });
  assert.deepEqual(Object.keys(empty), ['name', 'email', 'message']);
  for (const email of ['a', 'a@b', 'a @b.com']) {
    assert.ok(u.validateContact({ name: 'n', email, message: 'm' }).email);
  }
  assert.deepEqual(u.validateContact({ name: 'n', email: 'a@b.com', message: 'm' }), {});
});
```

- [ ] `node --test` → FAIL, 구현(`trim` 후 검사, 형식 `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) 후 PASS
- [ ] `input`: 해당 필드 오류를 갱신. `submit`: `preventDefault()`, 전체 검증, 첫 오류 필드에 focus
- [ ] `renderForm()`: 필드 아래 `textContent`로 오류 표시, `.input-invalid`, `aria-invalid`
- [ ] 성공 시 `#form-success`에 `메시지가 전송되었습니다` 표시 후 `reset()`. 다시 입력하면 숨김. 실제 전송 전에는 데모임을 문구에 밝힌다
- [ ] 커밋 `feat: add contact form validation`

### Task 8: 보너스 - 실제 메일 전송

필터(Task 6), 타이핑(Task 5), 시스템 다크 모드(Task 3)는 앞에서 처리한다.

**Files:** Modify `js/form.js`, `README.md`

- [ ] 본인이 [Formspree](https://formspree.io) 계정과 폼을 직접 만들고 폼 ID를 전달 (공개돼도 되는 값)
- [ ] 검증 통과 후 `fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })`
- [ ] 전송 중 버튼 비활성화, 실패 시 `전송에 실패했습니다` 표시하고 입력값 유지
- [ ] 실제 메일 수신 확인, 커밋 `feat: send contact form`

### Task 9: 배포, 문서, 최종 검증

**Files:** Modify `README.md`; Create `images/screenshots/{desktop,mobile,dark}.png`, `docs/learning-notes.md`

- [ ] `main`에 병합하고 push (원격 반영은 본인 확인 후)
- [ ] GitHub → Settings → Pages → Deploy from a branch → `main` / `(root)`
- [ ] 배포 URL에서 아래 체크리스트 전체 실행
- [ ] 스크린샷 3장 (데스크톱 1440px, 모바일 375px, 다크 모드)
- [ ] README: 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷, 실행 방법(Live Server), 테스트 방법(`node --test`), 기준값(300px, 60px, 0.2)
- [ ] `docs/learning-notes.md`에 아래 질문을 **본인 말로** 답하고 해당 코드 위치를 적는다
  1. 시맨틱 태그를 쓰는 이유와 내 구조 설계 기준
  2. Flexbox와 Grid의 차이, 선택 기준
  3. `querySelector` → `addEventListener` 흐름
  4. 화살표 함수, 구조분해, `map`/`filter`가 필요한 이유와 사용법
  5. `fetch`/`async`/`await`와 로딩·성공·실패 UI 표현
  6. 이벤트 → 상태 → DOM 업데이트 연결 (React 상태-렌더링의 기초)
- [ ] 제출: 저장소 URL `https://github.com/tqetri-ctrl/a1-1`, 배포 URL, 스크린샷 3장
- [ ] 커밋 `docs: add README, screenshots, learning notes`

**최종 체크리스트 (배포 URL, 최신 Chrome)**

- [ ] 375 / 768 / 1024 / 1440px 레이아웃 정상
- [ ] 햄버거 열기·닫기, 부드러운 스크롤, 스크롤 탑, 헤더 색 변경, 등장 애니메이션
- [ ] 다크 모드 새로고침 후 유지
- [ ] 저장소 카드 표시, 에러/재시도, 빈 상태, 필터
- [ ] 빈 값·잘못된 이메일 차단, 성공 메시지
- [ ] Console 오류 0, 404 요청 0
- [ ] `node --test` 전체 PASS
- [ ] 검색 결과 0: `\bvar\b`, `onclick`, `style=`, `\.style\.`, 외부 라이브러리 `<script src="http`

---

## 요구사항 추적표

| 요구사항 | Task |
|---|---|
| 1 폴더 분리(index, css, js, images), 외부 파일 연결, Live Server | 0, 1 |
| 2 시맨틱 태그 6종, 6개 영역, 앵커, alt, label | 1 |
| 3 외부 CSS, CSS 변수, 다크 변수 | 2 |
| 3 Flexbox 내비, Grid 카드, 모바일 퍼스트, 768/1024, 햄버거 표시 | 2 |
| 3 hover, transition, box-shadow | 2 |
| 4 defer, const/let, addEventListener, querySelector(All), textContent/innerHTML, classList | 1, 3~7, 9 |
| 4 click, submit, scroll, input, preventDefault | 3~7 |
| 5 햄버거, 부드러운 스크롤, 스크롤 탑, 헤더 변경 | 2, 4 |
| 5 다크 모드 + localStorage | 3 |
| 5 Intersection Observer | 5 |
| 6 폼 필수값, 이메일 형식, 근처 오류, 성공 메시지 | 7 |
| 7 화살표 함수, 템플릿 리터럴, 구조분해, map/filter/forEach | 3~7 |
| 8 fetch/async, 4상태, try/catch, 재시도, 403 | 6 |
| 9 상태→렌더링 3개 이상 (4개 + 메뉴) | 3, 4, 6, 7 |
| 10 GitHub Pages, README, 배포 URL에서 동작 | 9 |
| 최종 결과물 1~5 | 2~7, 9 |
| 과제 목표 6개 설명 | 9 (learning-notes) |
| 보너스 4종 (필터, 타이핑, 실제 전송, 시스템 다크 모드) | 6, 5, 8, 3 |
| 제약: 라이브러리 금지, 인라인 스타일 금지, Chrome | Global Constraints, 9 |
| 제출물: 저장소 URL, 배포 URL, 스크린샷 3종 | 9 |
| 레이트 리밋 주의 | 6 |
