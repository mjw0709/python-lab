# Python Lab

예훈이의 파이썬 학습 사이트. 사이트 주소: https://bucolic-dodol-26087d.netlify.app

이 저장소에 올리면 Netlify가 1~2분 안에 사이트를 자동으로 바꿉니다 (빌드 명령 없음, 루트 폴더 그대로 배포).

## 파일 구조

| 파일 | 하는 일 | 바꾸는 사람 |
|---|---|---|
| `index.html` | 화면과 기능(엔진). Unit 내용은 없음 | 기능을 바꿀 때만 |
| `units.js` | Unit 1~4 데이터 (`window.PL_UNITS`) | 거의 안 바꿈 |
| `units-more.js` | Unit 5부터의 데이터 (`window.PL_UNITS_MORE`). 같은 id가 있으면 units.js의 Unit을 대신함 | Unit을 추가할 때 |
| `sw.js` | 오프라인 저장 장치 (사이트와 파이썬 엔진 Pyodide 0.26.4를 노트북에 저장) | 거의 안 바꿈 |

`sw.js`를 켜는 코드는 Netlify 설정의 Snippet injection("Python Lab offline")에 들어 있습니다. index.html에는 없습니다.

## Unit 추가 규칙

- Level 0 워밍업(지난 Unit 개념: 예측 2개 + 줄 순서 맞추기 1개)
- Level 1 영어 지문(문단 3개, predict, numberNotes, keySentences, keyReasons)
- Level 2 수학(Unit 1 수준: 여러 단계, 큰 수)
- Level 3~7 새 개념 1개씩, 1~2줄 코드
- Level 8~9 배운 개념 3개 조합, trace 12단계 이하, 예측(ask: true)은 레벨당 3개 이하
- Level 10 쉬운 버그 1개 + 빈칸 1~2곳 미션
- 모든 expected 값은 실제로 실행해서 확인한 값만 넣기

## 기록 전송과 엄마 리포트
- `index.html`이 푼 기록(진행 상태, 틀린 예측, 힌트, 공부 시간)을 `/api/log`로 보냄. 인터넷이 없으면 노트북에 두었다가 연결되면 다시 보냄.
- `netlify/functions/log.mjs`: 기록을 Netlify Blobs에 기기별로 1개씩 보관. 읽기는 리포트 열쇠가 있어야 함.
- `report.html`: 엄마 리포트(하루 기록 / 약한 부분 / 누적). 처음 한 번은 열쇠가 붙은 주소로 열어야 함.
- `netlify.toml`: 사이트의 `*.html`, `*.js`만 `dist`로 복사해서 올림. 새 파일도 루트에 두면 자동 포함.
