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

## 단어 도움말
- 영어 글(lang="en")의 단어를 누르면 쉬운 영어 설명 → [한글 뜻 보기] 순서로 나옴. 🔊로 발음 듣기.
- 뜻은 `words.js`(공통 단어장) + 각 Unit의 `"words"` 칸에서 찾음. 새 Unit은 words.js에 없는 단어를 `"words"`에 넣음.
- `verify_units_more.py units-more.js words.js`가 뜻이 빠진 단어를 찾아 줌.

## 검사 코드
- `verify_units_more.py`(기본): 실행 결과, 단어장, trace의 단계별 변수·출력·비교 상자, 예측 상자가 실제로 뜨는지까지 검사.
- `verify_units_more_original.py`(비교용): 이전 검사. 두 검사 모두 마지막 줄이 `FAILURES 0`이어야 함.
- 함수 trace(2026.12.26 두 검사 통일): 함수를 부르는 줄은 두 번 나온다. 부르는 순간(상자 그대로) → 함수 안 줄들 → 돌아와서 결과 받음. 예) `def double(n)` / `return n * 2` / `x = double(3)` / `print(x)` → 줄 순서 1, 3, 2, 3, 4. 함수 안 상자는 돌아온 단계에서 뺀다. 반복이 끝날 때 for 줄을 다시 확인하는 단계(다음 줄이 반복 본문 밖)는 몇 개든 생략할 수 있다(두 검사 통일, 2026.12.26). while의 마지막 확인은 생략할 수 없다.

## 예측 채점
- 출력 예측은 쉼표 뒤 띄어쓰기를 무시함(`[22,24,26]` = `[22, 24, 26]`). 줄 끝 공백도 무시. 그 밖의 공백·구두점은 비교함.
- 변수 상자 예측은 공백, 대소문자, 숫자의 천 단위 쉼표(5,202)를 무시함.
- 누른 단어는 엄마 리포트의 '찾아본 단어'에 나옴. 단어장에 없는 단어도 따로 보여 줌.


## 2026.12.27 엔진 보완
- 기록 전송: 계속 눌러도 30초 안에는 보냄, 보내는 동안 바뀐 기록을 "보냄"으로 지우지 않음, keepalive 안 씀(크롬 64KB 제한), 30초마다 확인.
- 수학 문제에 `"wrongHints": {"오답": "안내"}`를 넣으면 그 오답을 썼을 때 그 안내가 나옴 (Unit 4 L2 q4에 적용).
- combo에서 답이 True/False인 상자에 숫자 등을 쓰면 "True/False로 답해" 안내가 나옴.

- 2026.12.27 Unit 21~25 추가 (and/or, 보스전, 클리커, 동전 연속, 주사위 2개). L2 수학에 wrongHints 사용.
- 2026.12.27 Unit 26~35 추가 (시즌 3: 로봇·보물 레이더·빙고·날씨 일기·야시장 / 시즌 4: 피아노·운동회·요일·연못·나의 캠프 연구소). 새 문법 없음.
