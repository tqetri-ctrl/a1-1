# 김승현 포트폴리오

SPICE 선임심사원·SW 품질 컨설턴트의 심사·컨설팅 실적을 소개하는 반응형 1페이지 웹사이트입니다.

- 저장소: https://github.com/tqetri-ctrl/a1-1
- 배포 URL: https://tqetri-ctrl.github.io/a1-1/
- 디자인 참고: patrykbarnas.com의 구성 방식(어두운 배경, 중앙 인사말, 이력 타임라인, 기술 띠). 글·이미지·코드는 새로 작성했습니다.

## 사용 기술

HTML5, CSS3(Flexbox, Grid, CSS 변수), JavaScript(ES2020+), GitHub REST API, Google Fonts. 외부 라이브러리는 사용하지 않습니다.

## 기능

- 모바일 퍼스트 반응형 (768px, 1024px)
- 다크 모드: `localStorage` 저장, 저장값이 없으면 시스템 설정을 따름
- 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑, 타이핑 효과, 이력 탭
- 컨설팅·심사 사례 12건: 분류 필터, 카드 선택 시 상세 요약(`#case/<id>` 주소, 뒤로 가기·ESC로 닫기). 고객사는 비식별 표기
- 개발 프로젝트 화면 슬라이드: 4초 자동 넘김, 이전·다음·일시정지, 손가락 넘김. 동작 줄이기 설정에서는 자동 넘김을 끔
- 사례별 수행 산출물: 상세 화면에서 겹친 문서 묶음으로 넘겨 보기, 크게 보기
- 보유 자격·강의 경력, 개발 방식(사용자 스토리 → 테스트 케이스 → TDD → 검토) 소개
- GitHub 저장소 목록(`GET /users/tqetri-ctrl/repos`, 빈 저장소 제외): 로딩 / 성공 / 에러(재시도, 403 요청 한도 포함) / 빈 상태, 언어 필터
- 문의 폼 유효성 검사 (데모: 실제 메일은 보내지 않음)

## 설계 설명

**시맨틱 태그.** 화면 읽기 도구와 검색 엔진이 구조를 알 수 있게 역할대로 나눴습니다. 상단은 `header`와 `nav`, 본문은 `main` 안의 주제별 `section`, 따로 떼어 읽어도 뜻이 통하는 카드와 경력 항목은 `article`, 저작권과 소셜 링크는 `footer`입니다.

**Flexbox와 Grid.** 한 방향으로 늘어놓고 남는 공간을 나누는 곳(네비게이션, 버튼 줄, 필터)은 Flexbox, 열과 행을 함께 맞춰야 하는 곳(사례·저장소 카드)은 Grid를 썼습니다. 카드 그리드는 `repeat(auto-fit, minmax(...))`로 미디어 쿼리 없이 열 수가 바뀝니다.

**DOM과 이벤트.** `querySelector`로 요소를 한 번 찾아 두고 `addEventListener`로 연결합니다. 폼은 `submit`에서 `event.preventDefault()`로 새로고침을 막습니다.

**ES6+.** 콜백은 화살표 함수, 필요한 값만 꺼낼 때는 구조분해 할당, HTML 생성은 템플릿 리터럴을 씁니다. `map`은 데이터를 카드로, `filter`는 언어·분류 걸러내기, `forEach`는 요소 순회에 씁니다. API에서 온 글자는 `escapeHtml`을 거쳐 넣습니다.

**비동기 상태.** `js/projects.js`의 `loadProjects`가 `async/await`와 `try/catch`로 요청합니다. `response.ok`가 아니면 에러로 처리하고, `status` 값(loading, success, empty, error)에 따라 `renderProjects`가 화면을 다시 그립니다.

**이벤트 → 상태 → 렌더링.**

| 이벤트 | 상태 | 렌더링 함수 |
|---|---|---|
| 테마 버튼 클릭 | `themeState` | `renderTheme` |
| 햄버거 클릭 | `navState` | `renderMenu` |
| API 응답, 언어 필터 클릭 | `projectState` | `renderProjects` |
| 폼 입력·제출 | `formState` | `renderForm` |
| 분류 필터 클릭 | `caseState` | `renderCases` |
| 이력 탭 클릭 | `tabState` | `renderTabs` |

## 기준값

| 항목 | 값 |
|---|---|
| 헤더 배경 변경 | 스크롤 60px 이상 |
| 스크롤 탑 버튼 표시 | 스크롤 300px 이상 |
| Intersection Observer threshold | 0.2 |

## 실행과 테스트

VS Code에서 Live Server의 "Go Live"를 누릅니다. 테스트는 Node.js 18 이상에서 실행합니다.

```powershell
node --test
```

## 스크린샷

| 데스크톱 | 다크 모드 | 모바일 |
|---|---|---|
| ![데스크톱 첫 화면](images/screenshots/desktop.png) | ![다크 모드 소개 영역](images/screenshots/dark.png) | ![모바일 첫 화면](images/screenshots/mobile.png) |
