// Python Lab 추가 Unit 데이터 (Unit 5부터 여기에 들어갑니다)
// 같은 id의 Unit이 있으면 units.js의 내용을 이 파일의 내용으로 바꿉니다.
window.PL_UNITS_MORE = [
  {
    "id": "unit5",
    "number": 5,
    "title": "Water Detective",
    "titleKo": "물 절약 탐정",
    "subject": "Environment & Math",
    "concepts": [
      "total = total + n",
      "+=",
      "adding in a loop",
      "adding i",
      "watching it grow"
    ],
    "theme": {
      "main": "#0b3d5c",
      "accent": "#7fe0ff",
      "soft": "#145a80"
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Unit 1~4 Review",
        "goal": "지난 Unit에서 배운 것 3개 다시 꺼내 보기",
        "items": [
          {
            "kind": "predict",
            "from": "unit4",
            "code": "for i in range(2, 7, 2):\n    print(i)",
            "inputs": [],
            "expected": "2\n4\n6"
          },
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print(17 // 5, 17 % 5)",
            "inputs": [],
            "expected": "3 2"
          },
          {
            "kind": "order",
            "from": "unit4",
            "prompt": "5, 10, 15, Done! 이 나오게 줄을 순서대로 쌓고, 안으로 들어가야 하는 줄은 들여쓰기 해 봐.",
            "lines": [
              {
                "text": "for i in range(1, 4):",
                "indent": 0
              },
              {
                "text": "print(i * 5)",
                "indent": 1
              },
              {
                "text": "print(\"Done!\")",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "5\n10\n15\nDone!"
          }
        ],
        "coach": "워밍업은 채점용이 아니라 기억을 다시 꺼내는 연습이에요. 틀려도 넘어가게 두세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Where Does the Water Go?",
        "goal": "영어 글을 끝까지 읽고 무슨 이야기인지 이해하면 끝!",
        "paragraphs": [
          "When you brush your teeth, do you leave the water running? It does not seem like much. But a bathroom faucet can pour out about 6 liters of water every minute. If you brush for 2 minutes with the water on, about 12 liters go down the drain.",
          "Small amounts add up quickly. If you brush twice a day, that is about 24 liters each day. After one week, it is much more. After one year, it is enough water to fill many bathtubs! Adding a small amount again and again is called accumulating.",
          "The good news is that the fix is easy. Turn off the tap while you brush, and use a cup to rinse. If everyone in a family of four does this, they can save almost 3,000 liters every month. A water detective finds small wastes of water and adds them up to see the big picture."
        ],
        "predict": {
          "question": "Look at the title. What will this text be about?",
          "choices": [
            "Why the ocean is salty",
            "How fish breathe under water",
            "How small amounts of water add up"
          ],
          "answer": 2
        },
        "numberNotes": [
          {
            "number": "6",
            "note": "수도꼭지에서 1분 동안 나오는 물의 양(L)"
          },
          {
            "number": "24",
            "note": "하루에 두 번 양치할 때 버려지는 물의 양(L)"
          },
          {
            "number": "3,000",
            "note": "4인 가족이 한 달에 아낄 수 있는 물의 양(L)"
          }
        ],
        "keySentences": [
          "But a bathroom faucet can pour out about 6 liters of water every minute.",
          "Small amounts add up quickly.",
          "The good news is that the fix is easy."
        ],
        "keyReasons": [
          "앞 문장은 '별거 아닌 것 같다'고 하고, 이 문장이 '사실은 많다'고 반대로 말해. 글쓴이가 하고 싶은 말이 여기 있어.",
          "하루, 일주일, 1년 이야기는 모두 이 문장의 예시야.",
          "이 문단은 해결 방법을 알려 줘. 컵 쓰기와 가족 이야기는 이 문장을 자세히 설명한 거야."
        ],
        "coach": "drain, accumulating, rinse는 뜻을 바로 알려 주지 말고 앞뒤 문장으로 추측하게 해 주세요. 수도꼭지 물의 양은 미국 환경보호청(EPA) 자료의 일반 수도꼭지(1분에 약 5.7~8.3L)를 바탕으로 '약 6L'로 잡았어요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Adding Up the Water",
        "goal": "읽은 내용으로 수학 문제 5개 풀기",
        "questions": [
          {
            "id": "q1",
            "prompt": "6 liters × 2 minutes = ___ liters",
            "answers": [
              "12"
            ],
            "hint": "1분에 6L씩 2분 동안."
          },
          {
            "id": "q2",
            "prompt": "12 liters × 2 times a day = ___ liters each day",
            "answers": [
              "24"
            ],
            "hint": "아침과 밤, 두 번 양치해."
          },
          {
            "id": "q3",
            "prompt": "24 liters × 7 days = ___ liters in one week",
            "answers": [
              "168"
            ],
            "hint": "24 × 7을 20 × 7과 4 × 7로 나눠서 구해 봐."
          },
          {
            "id": "q4",
            "prompt": "24 liters × 365 days = ___ liters in one year",
            "answers": [
              "8760"
            ],
            "hint": "24 × 300과 24 × 65를 따로 구해서 더해 봐."
          },
          {
            "id": "q5",
            "prompt": "A family of 4 for 30 days: 24 × 4 × 30 = ___ liters",
            "answers": [
              "2880"
            ],
            "hint": "24 × 4를 먼저 구하고 30을 곱해 봐."
          }
        ],
        "coach": "q5의 답 2,880L가 글에 나온 '거의 3,000L'와 같다는 걸 스스로 연결하면 칭찬해 주세요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Add and Save Again",
        "goal": "변수에 더한 값을 다시 넣기",
        "explain": "total = total + 12 means: take the number in the box, add 12, and put the new number back in the same box.",
        "example": "score = 5\nscore = score + 1",
        "block": "[total] 를 ((total) + (12)) (으)로 정하기",
        "predicts": [
          {
            "code": "total = 0\ntotal = total + 12\nprint(total)",
            "inputs": [],
            "expected": "12"
          },
          {
            "code": "total = 12\ntotal = total + 12\nprint(total)",
            "inputs": [],
            "expected": "24"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "같은 줄이 두 번 있어! 결과를 예측하고 실행해 봐.",
          "code": "total = 0\ntotal = total + 12\ntotal = total + 12\nprint(total)",
          "inputs": [],
          "expected": "24",
          "hints": [
            "한 줄씩 상자에 든 숫자를 따라가 봐.",
            "0 → 12 → 24"
          ],
          "solution": "24"
        },
        "coach": "수학에서 total = total + 12는 말이 안 되지만, 파이썬에서는 '오른쪽을 계산해서 왼쪽 상자에 넣기'라는 걸 짚어 주세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "The += Shortcut",
        "goal": "+= 로 짧게 쓰기",
        "explain": "total += 12 is a short way to write total = total + 12. It adds 12 to the box.",
        "example": "score += 1",
        "block": "[total] 에 (12) 만큼 더하기",
        "predicts": [
          {
            "code": "total = 0\ntotal += 12\ntotal += 12\nprint(total)",
            "inputs": [],
            "expected": "24"
          },
          {
            "code": "water = 6\nwater += 6\nwater += 6\nprint(water)",
            "inputs": [],
            "expected": "18"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "+= 를 한 줄 더 써서 36이 나오게 해 봐.",
          "code": "total = 0\ntotal += 12\ntotal += 12\nprint(total)",
          "inputs": [],
          "expected": "36",
          "hints": [
            "지금은 24가 나와. 12를 한 번 더 더해야 해.",
            "print 줄 위에 total += 12 를 한 줄 더 써."
          ],
          "solution": "total = 0\ntotal += 12\ntotal += 12\ntotal += 12\nprint(total)"
        },
        "coach": "엔트리의 '~에 ~만큼 더하기' 블록과 똑같다고 연결해 주세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Adding in a Loop",
        "goal": "반복문으로 계속 더하기",
        "explain": "Put += inside a for loop, and Python adds again and again. This is called accumulating.",
        "example": "for i in range(3):\n    total += 1",
        "block": "(7) 번 반복하기 안에 [total] 에 (24) 만큼 더하기",
        "predicts": [
          {
            "code": "total = 0\nfor day in range(7):\n    total += 24\nprint(total)",
            "inputs": [],
            "expected": "168"
          },
          {
            "code": "total = 0\nfor day in range(3):\n    total += 10\nprint(total)",
            "inputs": [],
            "expected": "30"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "30일 동안 버려지는 물을 구하게 숫자 하나만 바꿔 봐.",
          "code": "total = 0\nfor day in range(7):\n    total += 24\nprint(total)",
          "inputs": [],
          "expected": "720",
          "hints": [
            "range( ) 안의 숫자가 날짜 수야.",
            "7을 30으로 바꿔."
          ],
          "solution": "total = 0\nfor day in range(30):\n    total += 24\nprint(total)"
        },
        "coach": "첫 번째 예측이 Level 2 q3의 답(168)과 같다는 걸 짚어 주세요. 컴퓨터가 24를 7번 더해 준 거예요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Adding the Loop Variable",
        "goal": "반복 변수 i를 계속 더하기",
        "explain": "You can add i itself. Each time, i is a new number, so the total grows by a different amount.",
        "example": "for i in range(1, 3):\n    total += i",
        "predicts": [
          {
            "code": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
            "inputs": [],
            "expected": "15"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "1부터 10까지 더하면? 결과를 예측하고 실행해 봐.",
          "code": "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)",
          "inputs": [],
          "expected": "55",
          "hints": [
            "Unit 4 Level 2에서 1부터 10까지의 합을 구했었어.",
            "가우스의 방법: 5 × 11"
          ],
          "solution": "55"
        },
        "coach": "도전 문제가 Unit 4의 가우스 합(55)과 같은 답이에요. 컴퓨터는 하나씩 더하고, 가우스는 짝을 지었다는 차이를 이야기해 보세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Watching It Grow",
        "goal": "반복 안에 print를 넣어 늘어나는 과정 보기",
        "explain": "If print is pushed in, it runs every time the loop repeats. Then you can watch the total grow.",
        "example": "for i in range(2):\n    print(i)",
        "predicts": [
          {
            "code": "total = 0\nfor day in range(1, 4):\n    total += 24\n    print(\"Day\", day, total)",
            "inputs": [],
            "expected": "Day 1 24\nDay 2 48\nDay 3 72"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번엔 print가 안으로 안 들어가 있어! 결과가 어떻게 달라질까?",
          "code": "total = 0\nfor day in range(1, 4):\n    total += 24\nprint(\"Day\", day, total)",
          "inputs": [],
          "expected": "Day 3 72",
          "hints": [
            "들여쓰기가 없으면 반복이 다 끝난 뒤에 한 번만 실행돼.",
            "마지막 day는 3, 마지막 total은 72야."
          ],
          "solution": "Day 3 72"
        },
        "coach": "print 줄의 들여쓰기 하나로 결과가 3줄에서 1줄로 바뀌는 걸 비교하는 게 핵심이에요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Water Waste Counter",
        "goal": "input() + for + += 합치기",
        "intro": "며칠 동안 버려지는 물을 입력받아 계산해 보자.",
        "code": "days = int(input(\"How many days? \"))\ntotal = 0\nfor d in range(days):\n    total += 24\nprint(\"Water wasted:\", total, \"liters\")",
        "inputs": [
          "3"
        ],
        "expected": "Water wasted: 72 liters",
        "trace": [
          {
            "line": 1,
            "vars": {
              "days": "3"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "days": "3",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "days": "3",
              "total": "0",
              "d": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "days": "3",
              "total": "24",
              "d": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "days": "3",
              "total": "24",
              "d": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "days": "3",
              "total": "48",
              "d": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "days": "3",
              "total": "48",
              "d": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "days": "3",
              "total": "72",
              "d": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "days": "3",
              "total": "72",
              "d": "2"
            },
            "output": "Water wasted: 72 liters",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "입력값에 365를 넣어 봐. Level 2 q4의 1년 답과 같을까?",
          "code": "days = int(input(\"How many days? \"))\ntotal = 0\nfor d in range(days):\n    total += 24\nprint(\"Water wasted:\", total, \"liters\")",
          "inputs": [
            "365"
          ],
          "expected": "",
          "hints": [
            "입력값 칸의 3을 365로 바꿔.",
            "8760이 나오면 Level 2의 답과 같아."
          ],
          "solution": "입력값 365 → Water wasted: 8760 liters"
        },
        "coach": "예측은 처음 세 단계만 물어요. 규칙을 알았으면 [끝까지 보기]로 넘어가도 돼요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Tap vs Cup",
        "goal": "두 개의 합을 동시에 쌓기",
        "intro": "물을 틀어 두고 양치할 때와 컵을 쓸 때(하루 약 1L)를 이틀 동안 비교해 보자.",
        "code": "running = 0\ncup = 0\nfor day in range(1, 3):\n    running += 24\n    cup += 1\nprint(\"Running tap:\", running, \"liters\")\nprint(\"Using a cup:\", cup, \"liters\")",
        "inputs": [],
        "expected": "Running tap: 48 liters\nUsing a cup: 2 liters",
        "trace": [
          {
            "line": 1,
            "vars": {
              "running": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "running": "0",
              "cup": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "running": "0",
              "cup": "0",
              "day": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "running": "24",
              "cup": "0",
              "day": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "running": "24",
              "cup": "1",
              "day": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "running": "24",
              "cup": "1",
              "day": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "running": "48",
              "cup": "1",
              "day": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "running": "48",
              "cup": "2",
              "day": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "running": "48",
              "cup": "2",
              "day": "2"
            },
            "output": "Running tap: 48 liters",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "running": "48",
              "cup": "2",
              "day": "2"
            },
            "output": "Using a cup: 2 liters",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "range(1, 3)을 range(1, 31)로 바꿔서 한 달(30일)을 비교해 봐.",
          "code": "running = 0\ncup = 0\nfor day in range(1, 3):\n    running += 24\n    cup += 1\nprint(\"Running tap:\", running, \"liters\")\nprint(\"Using a cup:\", cup, \"liters\")",
          "inputs": [],
          "expected": "",
          "hints": [
            "30일이 되려면 range(1, 31)이야. 멈출 숫자는 포함되지 않아.",
            "720L와 30L가 나오면 성공!"
          ],
          "solution": "Running tap: 720 liters / Using a cup: 30 liters"
        },
        "coach": "상자 두 개가 동시에 커지는 걸 보는 레벨이에요. 컵 1L는 하루 두 번 헹구는 양을 넉넉하게 잡은 값이에요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Bug Hunt & Family Mission",
        "goal": "누적 버그 고치고 가족 미션 성공하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the reset bug",
            "guide": "3일이면 72가 나와야 하는데 24가 나와. 에러는 안 나. 왜일까?",
            "code": "for day in range(3):\n    total = 0\n    total += 24\nprint(total)",
            "inputs": [],
            "expected": "72",
            "hints": [
              "total = 0 줄이 반복문 안에 있어. 반복할 때마다 무슨 일이 생길까?",
              "total = 0 을 for 줄보다 위로 옮기고, 들여쓰기를 없애 봐."
            ],
            "solution": "total = 0\nfor day in range(3):\n    total += 24\nprint(total)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Our family's year",
            "guide": "우리 가족 4명이 1년 동안 물을 틀어 두고 양치하면? ___ 자리에 알맞은 것을 넣어 봐.",
            "code": "people = 4\ntotal = 0\nfor day in range(365):\n    total += 24 * ___\nprint(\"Our family wastes\", total, \"liters a year!\")",
            "inputs": [],
            "expected": "Our family wastes 35040 liters a year!",
            "hints": [
              "하루에 한 사람이 24L야. 사람이 몇 명이지?",
              "첫 줄의 변수 이름 people을 써도 되고, 숫자를 써도 돼."
            ],
            "solution": "people = 4\ntotal = 0\nfor day in range(365):\n    total += 24 * people\nprint(\"Our family wastes\", total, \"liters a year!\")"
          }
        ],
        "celebrate": "물 탐정 성공! 양치할 때 컵을 쓰면 우리 가족이 1년에 3만 리터 넘게 아낄 수 있어!",
        "coach": "a는 Unit 2, 4처럼 에러 없이 결과만 이상한 버그예요. '24가 나왔네, 72는 어디 갔을까?'만 물어봐 주세요."
      }
    ]
  }
];
