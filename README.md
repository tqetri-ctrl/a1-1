# 김승현 포트폴리오

SPICE 선임심사원·SW 품질 컨설턴트의 심사·컨설팅 실적을 소개하는 반응형 1페이지 웹사이트입니다.

- 저장소: https://github.com/tqetri-ctrl/a1-1
- 배포 URL: https://tqetri-ctrl.github.io/a1-1/
- 디자인 참고: patrykbarnas.com의 구성 방식(어두운 배경, 중앙 인사말, 이력 타임라인, 기술 띠). 글·이미지·코드는 새로 작성했습니다.

## 사용 기술

HTML5, CSS3(Flexbox, Grid, CSS 변수), JavaScript(ES2020+), Google Fonts. 외부 라이브러리는 사용하지 않습니다.

## 기능

- 모바일 퍼스트 반응형 (768px, 1024px)
- 다크 모드: `localStorage` 저장, 저장값이 없으면 시스템 설정을 따름
- 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑, 타이핑 효과, 이력 탭
- 컨설팅·심사 사례 12건: 분류 필터, 카드 선택 시 상세 요약(`#case/<id>` 주소, 뒤로 가기·ESC로 닫기). 고객사는 비식별 표기
- 개발 프로젝트 화면 슬라이드: 4초 자동 넘김, 이전·다음·일시정지, 손가락 넘김. 동작 줄이기 설정에서는 자동 넘김을 끔
- 사례별 수행 산출물: 상세 화면에서 겹친 문서 묶음으로 넘겨 보기, 크게 보기
- 보유 자격·강의 경력, 개발 방식(사용자 스토리 → 테스트 케이스 → TDD → 검토) 소개
- 문의 폼 유효성 검사 (데모: 실제 메일은 보내지 않음)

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
