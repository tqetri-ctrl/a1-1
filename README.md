# 나를 소개하는 웹페이지: 김승현 포트폴리오

외부 라이브러리 없이 HTML, CSS, JavaScript만으로 만든 반응형 1페이지 포트폴리오입니다. SPICE 선임심사원·SW 품질 컨설턴트의 실적을 소개하면서, "사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름과 GitHub API 연동을 구현했습니다.

- 배포 URL: https://tqetri-ctrl.github.io/a1-1/
- 저장소: https://github.com/tqetri-ctrl/a1-1
- 디자인 참고: patrykbarnas.com의 구성 방식(중앙 인사말, 이력 타임라인, 기술 띠), abni.net 사례 페이지의 카드·상세 구성. 코드는 새로 작성했습니다.

## 스크린샷

| 데스크톱 | 다크 모드 | 모바일 |
|---|---|---|
| ![데스크톱 첫 화면](images/screenshots/desktop.png) | ![다크 모드 소개 영역](images/screenshots/dark.png) | ![모바일 첫 화면](images/screenshots/mobile.png) |

## 목차

1. [사용 기술과 폴더 구조](#사용-기술과-폴더-구조)
2. [실행과 테스트](#실행과-테스트)
3. [요구 사항 대응표](#요구-사항-대응표)
4. [과제 목표 설명](#과제-목표-설명)
5. [시연 방법](#시연-방법)
6. [그 밖의 기능과 한계](#그-밖의-기능과-한계)

## 사용 기술과 폴더 구조

HTML5, CSS3(Flexbox, Grid, CSS 변수), JavaScript(ES2020+), GitHub REST API, Google Fonts. 배포는 GitHub Pages입니다.

```text
index.html          화면 구조
css/style.css       스타일 (라이트·다크 변수, 반응형)
js/utils.js         DOM 없는 순수 함수 (검증, 필터, 카드 HTML). 테스트 대상
js/theme.js         다크 모드
js/nav.js           햄버거 메뉴, 헤더, 스크롤 탑
js/reveal.js        스크롤 애니메이션, 타이핑 효과
js/tabs.js          경력 / 학력·교육 탭
js/projects.js      GitHub API 연동
js/form.js          문의 폼 검증과 전송 (Formspree)
js/case-data.js     컨설팅·심사 사례 데이터
js/cases.js         사례 카드, 분류 필터, 상세 화면
js/slider.js        개발 프로젝트 화면 슬라이드
images/             프로필, 사례 표지, 산출물, 화면 캡처
tests/              utils.js 단위 테스트
```

## 실행과 테스트

VS Code에서 Live Server 확장의 "Go Live"를 누릅니다. 테스트는 Node.js 18 이상에서 실행합니다.

```powershell
node --test
```

## 요구 사항 대응표

| 요구 사항 | 구현 |
|---|---|
| 섹션 | Hero, About, Skills, Projects, GitHub Projects, Contact, Footer |
| 시맨틱 태그 | `header` `nav` `main` `section` `article` `footer` |
| CSS 변수, 다크 변수 | `:root`, `[data-theme="dark"]` |
| 레이아웃 | 네비게이션은 Flexbox, 카드는 Grid `auto-fit` + `minmax` |
| 반응형 | 모바일 퍼스트, 768px와 1024px |
| 햄버거 메뉴 | `classList.toggle('active')`, ESC로 닫기 |
| 부드러운 스크롤 | `scroll-behavior: smooth` |
| 헤더 배경 변경 | 스크롤 **60px** 이상 |
| 스크롤 탑 버튼 | 스크롤 **300px** 이상에서 표시 |
| 스크롤 애니메이션 | Intersection Observer, threshold **0.2** |
| 다크 모드 유지 | `localStorage`의 `theme` 값 |
| 폼 | 필수값·이메일 형식 검증, 필드 아래 에러, Formspree로 전송, 전송 중·성공·실패 표시 |
| API | `GET /users/tqetri-ctrl/repos`, 로딩·성공·에러(재시도)·빈 상태 |
| 코드 규칙 | `defer` 사용. `var`·`onclick`·인라인 스타일 미사용 |
| 보너스 | 언어 필터, 타이핑 효과, `prefers-color-scheme` 감지, 폼 실제 전송(Formspree) |

## 과제 목표 설명

### 1. 시맨틱 태그를 왜 쓰고, 어떤 기준으로 구조를 나눴나

`div`는 뜻이 없지만 시맨틱 태그는 영역의 역할을 알려 줍니다. 화면 읽기 도구는 이를 이용해 원하는 영역으로 바로 이동하고, 검색 엔진은 본문을 구분합니다. 코드를 읽는 사람도 구조를 빨리 파악합니다.

| 태그 | 기준 | 이 페이지에서 |
|---|---|---|
| `header` + `nav` | 머리글과 이동 메뉴 | 로고, 앵커 링크, 테마·메뉴 버튼 |
| `main` | 페이지에 하나뿐인 본문 | Hero부터 Contact까지 |
| `section` | 제목이 있는 주제 단위 | About, Skills, Projects 등 |
| `article` | 떼어 내어 읽어도 뜻이 통하는 것 | 저장소 카드, 사례 카드, 경력 항목 |
| `footer` | 저작권과 외부 링크 | GitHub, YouTube |

폼은 `label for`와 `input id`를 맞춰, 라벨을 눌러도 입력란이 선택되게 했습니다.

### 2. Flexbox와 Grid의 차이, 선택 기준

- **Flexbox는 1차원**입니다. 한 줄(또는 한 열)에 놓고 남는 공간을 나눕니다. 내용 크기가 배치를 정할 때 씁니다. 예: 네비게이션(`.nav`, 로고 왼쪽·메뉴 오른쪽), 버튼 줄(`.cta`), 필터(`.filters`)
- **Grid는 2차원**입니다. 열과 행의 틀을 먼저 정하고 그 안에 넣습니다. 카드 크기를 맞출 때 씁니다. 예: 저장소 카드(`.card-grid`), 사례 카드(`.case-grid`)

```css
grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
```

카드의 최소 너비를 280px로 두고, 들어가는 만큼 열을 만든 뒤 남는 폭은 `1fr`로 나눕니다. 그래서 미디어 쿼리 없이 열 수가 바뀝니다. `min(100%, 280px)`는 화면이 280px보다 좁을 때 넘치지 않게 합니다. `auto-fit`은 빈 열을 접어 카드가 폭을 채우고, `auto-fill`은 빈 열을 남깁니다.

### 3. DOM 선택과 이벤트 연결

`querySelector`(하나) 또는 `querySelectorAll`(여러 개)로 요소를 찾고, `addEventListener`로 "이 일이 일어나면 이 함수를 실행한다"를 등록합니다.

```js
const themeButton = document.querySelector('#theme-toggle');
themeButton.addEventListener('click', () => { /* 상태 변경 → 렌더 */ });
```

- HTML의 `onclick` 대신 쓰는 이유: 구조(HTML)와 동작(JS)이 분리되고, 한 요소에 여러 동작을 연결할 수 있습니다.
- `defer`: HTML을 다 읽은 뒤 스크립트를 순서대로 실행하므로, `querySelector`가 요소를 찾지 못하는 일이 없습니다.
- 사용한 이벤트: `click`, `submit`, `input`, `scroll`, `keydown` 등
- `event.preventDefault()`: 폼 제출의 기본 동작(페이지 새로고침)을 막고 JavaScript로 검증합니다.
- 이벤트 위임: 사례 필터는 버튼마다가 아니라 부모에 한 번 연결하고 `target.closest()`로 눌린 버튼을 찾습니다. 버튼을 다시 그려도 연결이 유지됩니다.
- 내용 변경: 글자만 바꿀 때는 `textContent`, 태그를 만들 때는 `innerHTML`, 모양을 바꿀 때는 `classList`의 `add`·`remove`·`toggle`을 씁니다.

### 4. 화살표 함수, 구조분해 할당, 배열 메서드

| 문법 | 왜 쓰나 | 예 |
|---|---|---|
| 화살표 함수 | 콜백을 짧게 씁니다 | `repos.filter(({ size }) => size > 0)` |
| 구조분해 할당 | 필요한 값만 이름으로 꺼냅니다 | `const { name, html_url: url } = repo;` (`createCardHTML`) |
| 템플릿 리터럴 | 데이터를 넣어 HTML을 만듭니다 | `` `<h3>${escapeHtml(name)}</h3>` `` |
| `map` | 배열을 같은 길이의 새 배열로 바꿉니다 | 저장소 데이터 → 카드 HTML |
| `filter` | 조건에 맞는 것만 고릅니다 | `visibleRepos`, `filterByLanguage`, `filterCases` |
| `forEach` | 결과 배열 없이 순회합니다 | 버튼마다 이벤트 연결, 탭 상태 갱신 |

`map`과 `filter`는 원본 배열을 바꾸지 않아, 필터를 여러 번 눌러도 받아 온 데이터가 그대로 남습니다. `innerHTML`에 넣는 외부 데이터는 `escapeHtml`로 바꿔, 저장소 설명에 태그가 있어도 글자로만 보이게 합니다.

### 5. `fetch`와 `async/await`, 로딩·성공·실패 표현

네트워크 요청은 시간이 걸리므로 `fetch`는 결과 대신 Promise를 돌려줍니다. `await`는 결과가 올 때까지 그 함수만 기다리게 하고, 화면은 계속 동작합니다.

`js/projects.js`의 `loadProjects` 핵심입니다.

```js
projectState.status = 'loading';
renderProjects();
try {
  const response = await fetch(REPOS_URL);
  if (!response.ok) throw new Error(`GitHub API ${response.status}`);
  const repos = visibleRepos(await response.json());
  projectState.repos = repos;
  projectState.status = repos.length ? 'success' : 'empty';
} catch (error) {
  projectState.status = 'error';
}
renderProjects();
```

`fetch`는 403이나 404 응답을 실패로 처리하지 않습니다. 네트워크 오류일 때만 예외가 나므로 `response.ok`를 직접 확인해 `throw`합니다.

| `status` | 화면 |
|---|---|
| `loading` | 스피너와 "로딩 중..." |
| `success` | 언어 필터와 저장소 카드 |
| `empty` | "표시할 프로젝트가 없습니다" |
| `error` | "프로젝트를 불러올 수 없습니다"와 다시 시도 버튼 |

인증 없이 호출하면 IP당 1시간에 60번까지만 허용됩니다. 넘으면 403이 오고 에러 화면이 나옵니다.

### 6. 이벤트 → 상태 → 렌더링

이벤트 처리 함수는 **상태를 바꾼 뒤 렌더 함수를 부릅니다.** 렌더 함수는 상태를 보고 화면을 그립니다. 화면이 왜 그렇게 보이는지는 상태를 확인하면 알 수 있습니다. React의 `state`와 렌더링이 이 흐름을 자동화한 것입니다.

| 이벤트 | 상태 | 렌더 함수 | 바뀌는 화면 |
|---|---|---|---|
| 테마 버튼 클릭 | `themeState` | `renderTheme` | 전체 색상 |
| 햄버거 클릭 | `navState` | `renderMenu` | 메뉴 열림·닫힘 |
| API 응답, 언어 필터 클릭 | `projectState` | `renderProjects` | 저장소 영역 |
| 폼 입력·제출, 전송 응답 | `formState` | `renderForm` | 에러 메시지, 전송 상태, 버튼 |
| 분류 필터 클릭 | `caseState` | `renderCases` | 사례 카드 목록 |
| 이력 탭 클릭 | `tabState` | `renderTabs` | 타임라인 |

다크 모드를 예로 들면 다음과 같습니다.

1. 버튼을 누르면 `themeState.theme`를 바꾸고 `localStorage`에 저장합니다.
2. `renderTheme`이 `<html data-theme="...">`를 바꿉니다.
3. CSS의 `[data-theme="dark"]` 변수가 적용되어 색이 한 번에 바뀝니다.
4. 새로고침하면 저장값을 읽고, 없으면 시스템 설정(`prefers-color-scheme`)을 따릅니다.

## 시연 방법

개발자 도구(F12)를 열고 확인합니다.

| 보여줄 것 | 방법 |
|---|---|
| 반응형, 햄버거 메뉴 | 기기 도구 모음(Ctrl+Shift+M)에서 너비를 375px, 768px, 1024px로 변경 |
| 다크 모드 유지 | 테마 버튼을 누른 뒤 새로고침, Application → Local Storage의 `theme` 확인 |
| 로딩 상태 | Console에서 `projectState.status = 'loading'; renderProjects();` |
| 빈 상태 | Console에서 `projectState.status = 'empty'; renderProjects();` |
| 에러와 재시도 | Console에서 `projectState.status = 'error'; renderProjects();` 실행 후 "다시 시도" 클릭 |
| 실제 요청 실패 | Network 요청 차단에 `api.github.com`을 추가하고 새로고침 |
| 폼 검증 | 빈 채로 제출, 이메일에 `a@b`를 입력 |
| 전송 실패 | Network 요청 차단에 `formspree.io`를 추가하고 제출 |

## 그 밖의 기능과 한계

- 컨설팅·심사 사례 12건: 분류 필터, 상세 화면(`#case/<id>` 주소, 뒤로 가기·ESC로 닫기), 산출물 문서 묶음 넘겨 보기. 고객사는 비식별 표기
- 개발 프로젝트 화면 슬라이드: 4초 자동 넘김, 이전·다음·일시정지, 손가락 넘김
- 보유 자격, 강의 경력, 개발 방식(사용자 스토리 → 테스트 케이스 → TDD → 검토) 소개
- 동작 줄이기(`prefers-reduced-motion`) 설정에서는 애니메이션과 자동 넘김을 끔
- 문의 폼에 입력한 내용은 Formspree를 거쳐 메일로 전달됩니다. 무료 요금제에는 월 전송 횟수 제한이 있습니다.
- GitHub API 응답을 저장하지 않으므로 새로고침할 때마다 요청합니다.
