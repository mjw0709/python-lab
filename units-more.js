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
  },
  {
    "id": "unit6",
    "number": 6,
    "title": "The Secret Code",
    "titleKo": "시저 암호",
    "subject": "History & Computer Science",
    "concepts": [
      "strings with +=",
      "indexing [ ]",
      "len()",
      ".index()",
      "for ch in a string"
    ],
    "theme": {
      "main": "#251445",
      "accent": "#c1fa65",
      "soft": "#43266c"
    },
    "words": {
      "across": [
        "from one side to the other",
        "건너서, 가로질러"
      ],
      "alphabet": [
        "all the letters of a language in order",
        "알파벳, 순서대로 늘어놓은 글자들"
      ],
      "army": [
        "a large group of soldiers",
        "군대"
      ],
      "b": [
        "the letter just after A",
        "알파벳 글자 B"
      ],
      "battlefield": [
        "a place where two armies fight",
        "전쟁터"
      ],
      "c": [
        "the letter just after B",
        "알파벳 글자 C"
      ],
      "caesar": [
        "a Roman leader who wrote secret messages",
        "카이사르, 비밀 편지를 쓴 로마의 지도자"
      ],
      "carry": [
        "to take something with you",
        "가지고 가다"
      ],
      "ch": [
        "a short name for a box holding one character",
        "글자 하나를 담는 변수 이름"
      ],
      "character": [
        "one letter, number, space, or other mark in text",
        "문자 하나, 공백도 포함"
      ],
      "cipher": [
        "a rule for changing letters to hide a message",
        "글자를 바꿔 뜻을 숨기는 암호 방식"
      ],
      "come": [
        "to follow something in a list",
        "순서상 뒤에 오다"
      ],
      "could": [
        "was able to do something",
        "~할 수 있었다"
      ],
      "cross": [
        "to go from one side to the other",
        "건너다"
      ],
      "d": [
        "the letter just after C",
        "알파벳 글자 D"
      ],
      "end": [
        "the part that comes last",
        "끝, 맨 뒤"
      ],
      "enemy": [
        "someone fighting against your side",
        "적"
      ],
      "english": [
        "the language you are reading now",
        "영어, 영어의"
      ],
      "extra": [
        "more than the amount already counted",
        "추가로 남은"
      ],
      "finger": [
        "one of the long parts of your hand",
        "손가락"
      ],
      "forward": [
        "toward the next letters, from A toward B",
        "앞으로, 알파벳 순서대로"
      ],
      "grab": [
        "to take something quickly with your hand",
        "홱 낚아채다"
      ],
      "has": [
        "holds something or includes it",
        "가지고 있다, 포함하다"
      ],
      "hid": [
        "kept something secret in the past",
        "숨겼다, hide의 과거형"
      ],
      "hide": [
        "to keep something from being seen or understood",
        "숨기다"
      ],
      "history": [
        "the study of things that happened long ago",
        "역사"
      ],
      "index": [
        "a position number that starts at zero in Python",
        "인덱스, 0부터 시작하는 자리 번호"
      ],
      "indexing": [
        "using a position number to get a character",
        "인덱싱, 자리 번호로 문자 꺼내기"
      ],
      "join": [
        "to put parts together to make one thing",
        "이어 붙이다"
      ],
      "julius": [
        "the first part of the name Julius Caesar",
        "율리우스, 카이사르의 이름 일부"
      ],
      "lap": [
        "one trip all the way around a circle",
        "한 바퀴"
      ],
      "leader": [
        "a person who guides a group of people",
        "지도자"
      ],
      "learn": [
        "to find out how something works",
        "배우다"
      ],
      "len": [
        "a Python tool that counts characters in a string",
        "문자열의 길이를 알려 주는 파이썬 함수"
      ],
      "length": [
        "how many characters a string has",
        "길이, 문자열에 들어 있는 문자 수"
      ],
      "letter": [
        "one part of the alphabet, like A or B",
        "알파벳 글자 하나"
      ],
      "little": [
        "small in size",
        "작은"
      ],
      "machine": [
        "a tool with parts that work together",
        "기계"
      ],
      "meaning": [
        "the idea that words give you",
        "뜻, 의미"
      ],
      "message": [
        "something you want to tell another person",
        "전할 말, 메시지"
      ],
      "miss": [
        "to fail to understand something",
        "뜻을 알아차리지 못하다"
      ],
      "note": [
        "a short message written on paper",
        "쪽지"
      ],
      "now": [
        "at this point in the activity",
        "이제"
      ],
      "order": [
        "the way things follow one another",
        "순서"
      ],
      "page": [
        "one side of a sheet of paper",
        "종이 한 쪽, 페이지"
      ],
      "paper": [
        "a thin sheet you can write on",
        "종이"
      ],
      "pick": [
        "to choose one thing from a group",
        "고르다"
      ],
      "place": [
        "one spot in a row or on a wheel",
        "자리, 칸"
      ],
      "plan": [
        "what you decide to do before you do it",
        "계획, 작전"
      ],
      "pointer": [
        "a little arrow that shows a spot on a wheel",
        "원판의 한 칸을 가리키는 바늘"
      ],
      "position": [
        "the spot where a letter sits in a string",
        "문자열에서 글자가 있는 위치"
      ],
      "river": [
        "a long stream of water flowing across land",
        "강"
      ],
      "roman": [
        "from the city of Rome long ago",
        "고대 로마의"
      ],
      "science": [
        "the study of how things work",
        "과학"
      ],
      "secret": [
        "something only certain people should know",
        "비밀, 비밀의"
      ],
      "send": [
        "to make a message go to another person",
        "보내다"
      ],
      "still": [
        "even with all that",
        "그런데도, 여전히"
      ],
      "stranger": [
        "someone you do not know",
        "낯선 사람"
      ],
      "string": [
        "a piece of text, even one with no letters",
        "문자열, 비어 있을 수도 있는 글자의 모음"
      ],
      "touch": [
        "to put your finger on something",
        "손가락으로 짚다"
      ],
      "try": [
        "to do something to see what happens",
        "시도하다, 해 보다"
      ],
      "version": [
        "one way of doing or making something",
        "방식, 여기서 쓰는 방법"
      ],
      "visit": [
        "to go to each letter one by one",
        "글자를 차례로 살펴보다"
      ],
      "wheel": [
        "a round object with letters around its edge",
        "가장자리에 글자를 적은 원판"
      ],
      "x": [
        "the letter just before Y",
        "알파벳 글자 X"
      ],
      "z": [
        "the last letter of the English alphabet",
        "영어 알파벳의 마지막 글자 Z"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Add and Repeat",
        "goal": "더한 값을 모으는 법과 나머지를 구하는 법을 떠올리기",
        "items": [
          {
            "kind": "predict",
            "from": "unit5",
            "code": "total = 8\ntotal += 5\nprint(total)",
            "inputs": [],
            "expected": "13"
          },
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print(28 % 26)",
            "inputs": [],
            "expected": "2"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "1부터 3까지 더한 뒤 마지막에 6만 한 번 나오게 해 봐. 반복할 줄만 안으로 들여써 줘.",
            "lines": [
              {
                "text": "total = 0",
                "indent": 0
              },
              {
                "text": "for i in range(1, 4):",
                "indent": 0
              },
              {
                "text": "total += i",
                "indent": 1
              },
              {
                "text": "print(total)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "6"
          }
        ],
        "coach": "두 번째 문제의 나머지 2가 Level 9에서 다시 나와요. 줄 맞추기에서 1, 3, 6이 모두 보이면 print가 어디에 있는지만 살펴보게 해 주세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: How Did Caesar Send Secret Messages?",
        "goal": "카이사르가 글자를 바꾼 까닭과 Z 다음의 규칙 찾기",
        "paragraphs": [
          "Imagine you are carrying a note to a friend across a battlefield. What if an enemy grabs it and reads the plan? Julius Caesar, a Roman leader, used a secret way to write messages. A stranger could see every mark on the page and still miss the meaning.",
          "In our version of the Caesar cipher, each letter moves forward 3 places. Try it with your finger. Start on A and touch B, C, and D in order. Write D instead of A. Now start on B and make the same jumps. Which letter will you write this time?",
          "What happens when your finger reaches the end of the alphabet? On a wheel of 26 English letters, the next letter after Z is A. A little pointer can move around the wheel again and again. After a full lap, the pointer is back where it started."
        ],
        "predict": {
          "question": "Look at the title. What will you learn about?",
          "choices": [
            "How a Roman army crossed a river",
            "How Caesar hid a message by changing letters",
            "How people made paper for notes"
          ],
          "answer": 1
        },
        "numberNotes": [
          null,
          {
            "number": "3",
            "note": "한 글자에서 앞으로 이동하는 칸 수"
          },
          {
            "number": "26",
            "note": "영어 알파벳 원판을 한 바퀴 도는 데 필요한 칸 수"
          }
        ],
        "keySentences": [
          "Julius Caesar, a Roman leader, used a secret way to write messages.",
          "In our version of the Caesar cipher, each letter moves forward 3 places.",
          "On a wheel of 26 English letters, the next letter after Z is A."
        ],
        "keyReasons": [
          "앞에서는 적이 쪽지를 읽을 위험을, 뒤에서는 뜻을 알기 어려운 결과를 보여 줘. 둘을 이어 주는 카이사르의 방법이 이 문장에 나와.",
          "A로 시작해도 B로 시작해도 쓰는 규칙은 같아. 두 예를 모두 설명하는 문장이야.",
          "첫 질문에 바로 답해 줘. Z와 A가 이웃이라서 끝에 닿아도 계속 갈 수 있어."
        ],
        "coach": "첫 장면은 상상한 상황이에요. 카이사르가 사적인 편지에 쓴 방식은 수에토니우스 《카이사르의 생애》 56.6(https://lexundria.com/suet_jul/56.6/r)에 나와요. A에서 D까지 3칸 옮기는 예와 Z 다음에 A로 이어지는 규칙은 케임브리지대 출판부 《Codes and Ciphers》 2장(https://doi.org/10.1017/CBO9780511542978.003)을 참고했어요. 영어 알파벳 26자와 0~25 번호는 하버드대 CS50의 Caesar(https://cs50.harvard.edu/x/psets/2/caesar/)를 따랐어요. 원판은 오늘의 영어 실습용이에요. B에서 출발할 때 첫발이 C인지 봐 주세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: The Alphabet Wheel",
        "goal": "큰 수를 한 바퀴씩 묶고 남은 칸만 움직여 도착할 글자 찾기",
        "questions": [
          {
            "id": "q1",
            "prompt": "A machine reads 102 notes. Each note has 17 letters. How many letters does it read in all?",
            "answers": [
              "1734"
            ],
            "hint": "쪽지 102장을 100장과 2장으로 나눠 봐. 17 × 100에 17 × 2를 더하면 돼."
          },
          {
            "id": "q2",
            "prompt": "The pointer moves 3 places for each letter. How many places does it move for 1,734 letters?",
            "answers": [
              "5202"
            ],
            "hint": "글자마다 3칸씩이야. 1,700 × 3과 34 × 3을 더해 봐."
          },
          {
            "id": "q3",
            "prompt": "One lap takes 26 moves, so 100 laps take 2,600 moves. How many full laps can the pointer make in 5,202 moves?",
            "answers": [
              "200"
            ],
            "hint": "2,600 + 2,600 = 5,200이야. 100바퀴씩 몇 묶음이지? 남은 2칸으로는 한 바퀴를 더 돌 수 없어."
          },
          {
            "id": "q4",
            "prompt": "The pointer makes 5,202 moves. It uses 5,200 of them for full laps. How many extra moves does it make?",
            "answers": [
              "2"
            ],
            "hint": "전체 5,202칸에서 바퀴를 다 도는 데 쓴 5,200칸을 빼 봐."
          },
          {
            "id": "q5",
            "prompt": "The pointer starts on X. After 5,200 moves, it is back on X. Which letter does it reach after 5,202 moves in all?",
            "answers": [
              "Z"
            ],
            "hint": "5,200칸째에 X야. 5,201칸째는 Y야. 한 칸 더 가면 어디일까?"
          }
        ],
        "coach": "쪽지 수와 글자 수는 실습용으로 정했어요. 3번에서는 2,600칸이 100바퀴라는 단서로 5,200칸에 100바퀴 묶음이 몇 개 들어가는지 보게 해 주세요. 4번과 5번에는 한 바퀴씩 묶어 쓴 5,200칸을 다시 제시했어요. 3번에서 막혀도 X에서 두 칸만 움직여 마지막 문제를 풀 수 있어요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Join Strings",
        "goal": "글자에 +=를 써서 비밀 단어 만들기",
        "explain": "A string is text inside quotation marks. With strings, += adds new text at the end.",
        "example": "word = \"BO\"\nword += \"X\"",
        "block": "(BO) 과(와) (X) 을(를) 합친 값",
        "predicts": [
          {
            "code": "word = \"BO\"\nword += \"X\"\nprint(word)",
            "inputs": [],
            "expected": "BOX"
          },
          {
            "code": "word = \"8\"\nword += \"5\"\nprint(word)",
            "inputs": [],
            "expected": "85"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "두 번째 줄의 따옴표 안만 바꿔서 MAP을 만들어 봐.",
          "code": "word = \"MA\"\nword += \"X\"\nprint(word)",
          "inputs": [],
          "expected": "MAP",
          "hints": [
            "MA까지는 이미 있어. 마지막에 무슨 글자가 필요할까?",
            "\"X\"를 \"P\"로 바꿔 봐."
          ],
          "solution": "word = \"MA\"\nword += \"P\"\nprint(word)"
        },
        "coach": "워밍업의 숫자 8과 5는 더하면 13이에요. 이번에는 따옴표가 있어서 8 옆에 5가 붙어요. 두 결과가 다른 까닭을 아이가 직접 짚어 보게 해 주세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Pick a Letter",
        "goal": "0부터 시작하는 번호로 원하는 글자 꺼내기",
        "explain": "An index is a position number. Python starts at 0, so word[0] gives you the first letter.",
        "example": "word = \"BOX\"\nprint(word[0])",
        "block": "(BOX) 의 (1) 번째 글자",
        "predicts": [
          {
            "code": "word = \"BOX\"\nprint(word[0], word[2])",
            "inputs": [],
            "expected": "B X"
          },
          {
            "code": "word = \"MAP\"\nprint(word[1])",
            "inputs": [],
            "expected": "A"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "BOX의 가운데 글자 O만 나오게 대괄호 안의 숫자를 바꿔 봐.",
          "code": "word = \"BOX\"\nprint(word[2])",
          "inputs": [],
          "expected": "O",
          "hints": [
            "B가 0번이야. 그다음 번호는 뭘까?",
            "B, O, X 아래에 0, 1, 2를 나란히 써 봐."
          ],
          "solution": "word = \"BOX\"\nprint(word[1])"
        },
        "coach": "엔트리의 첫 번째 글자가 파이썬의 0번이에요. 단어 아래에 번호를 적어 보고 B가 몇 번인지부터 물어보세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Find the Length",
        "goal": "len()으로 글자 수를 세고 마지막 자리 번호와 구별하기",
        "explain": "len() counts the characters in a string. A space counts as one character too.",
        "example": "word = \"BOX\"\nprint(len(word))",
        "block": "(BOX) 의 글자 수",
        "predicts": [
          {
            "code": "word = \"BOX\"\nabc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nprint(len(word), len(abc))",
            "inputs": [],
            "expected": "3 26"
          },
          {
            "code": "print(len(\"A B\"))",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "따옴표 사이에 아무것도 없어. 길이는 얼마일까?",
          "code": "word = \"\"\nprint(len(word))",
          "inputs": [],
          "expected": "0",
          "hints": [
            "공백이 한 칸이라도 있는지 살펴봐.",
            "따옴표는 세지 않아. 안에 글자도 공백도 없으면 0이야."
          ],
          "solution": "0"
        },
        "coach": "BOX는 3글자이고 마지막 글자 X는 2번이에요. 도전의 빈 문자열은 마지막 미션에서 완성한 글자를 모을 때 쓰게 돼요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Find the Index",
        "goal": "글자를 주면 .index()로 그 글자의 자리 번호 찾기",
        "explain": "Use .index() to find the first position of a letter in a string. The first position is 0.",
        "example": "word = \"BOX\"\nprint(word.index(\"X\"))",
        "block": "(BOX) 에서 (X) 의 시작 위치",
        "predicts": [
          {
            "code": "word = \"BOX\"\nprint(word.index(\"B\"))",
            "inputs": [],
            "expected": "0"
          },
          {
            "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nprint(abc.index(\"X\"))",
            "inputs": [],
            "expected": "23"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "O가 두 번 있어. .index()는 어느 자리 번호를 줄까?",
          "code": "word = \"MOON\"\nprint(word.index(\"O\"))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "왼쪽부터 M은 0번이야.",
            "처음 만나는 O에서 멈춰. 두 번째 O까지 가지 않아."
          ],
          "solution": "1"
        },
        "coach": "엔트리의 시작 위치는 1부터 세고 파이썬은 0부터 세요. word[2]와 word.index(\"X\")에서 무엇을 주고 무엇을 돌려받는지 바꿔 말해 보세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "One Letter at a Time",
        "goal": "for로 한 글자씩 꺼내기 · print가 밖에 있으면 다 모은 뒤 한 번만 출력해",
        "explain": "A for loop can visit each letter in a string. Each time, ch holds the next letter.",
        "example": "for ch in \"GO\":\n    print(ch)",
        "predicts": [
          {
            "code": "for ch in \"X\":\n    print(ch)",
            "inputs": [],
            "expected": "X"
          },
          {
            "code": "word = \"\"\nfor ch in \"GO\":\n    word += ch\nprint(word)",
            "inputs": [],
            "expected": "GO"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "GO를 BOX로 바꿔서 B, O, X가 한 줄에 하나씩 나오게 해 봐.",
          "code": "for ch in \"GO\":\n    print(ch)",
          "inputs": [],
          "expected": "B\nO\nX",
          "hints": [
            "따옴표 안의 단어만 바꿔.",
            "첫 줄을 for ch in \"BOX\": 로 바꿔 봐."
          ],
          "solution": "for ch in \"BOX\":\n    print(ch)"
        },
        "coach": "Unit 4의 i에 숫자가 들어간 것처럼 이번에는 ch에 글자가 들어가요. 두 번째 예측에서는 반복이 끝난 뒤 GO가 한꺼번에 나와요. 도전에서는 print가 안쪽이라 세 글자가 따로 나와요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Move Three Places",
        "goal": "for, .index(), [ ]를 함께 써서 GO를 한 글자씩 바꾸기",
        "intro": "G와 O를 차례로 꺼내자. i는 그 글자의 번호야. 거기에 3을 더한 자리에 어떤 글자가 있을까? 상자에 글자를 쓸 때는 따옴표를 빼 줘.",
        "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nfor ch in \"GO\":\n    i = abc.index(ch)\n    print(abc[i + 3])",
        "inputs": [],
        "expected": "J\nR",
        "trace": [
          {
            "line": 1,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "ch": "G"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "ch": "G",
              "i": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "ch": "G",
              "i": "6"
            },
            "output": "J",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "ch": "O",
              "i": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "ch": "O",
              "i": "14"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "ch": "O",
              "i": "14"
            },
            "output": "R",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "GO를 NO로 바꿔서 Q와 R이 한 줄에 하나씩 나오게 해 봐.",
          "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nfor ch in \"GO\":\n    i = abc.index(ch)\n    print(abc[i + 3])",
          "inputs": [],
          "expected": "Q\nR",
          "hints": [
            "첫 글자 G만 N으로 바꿔 봐.",
            "for ch in \"NO\": 로 시작하면 N은 Q로, O는 R로 바뀌어."
          ],
          "solution": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nfor ch in \"NO\":\n    i = abc.index(ch)\n    print(abc[i + 3])"
        },
        "coach": "G가 처음 ch에 담길 때와 i에 6이 들어갈 때만 물어요. 반복문의 첫 줄로 돌아갔을 때 ch가 O로 바뀌는지 보세요. 이 단계에서는 A부터 W까지만 써요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "What Comes After Z?",
        "goal": ".index(), %, [ ]로 Z를 지나도 처음으로 이어지게 만들기",
        "intro": "A는 0번, Z는 25번이야. 3칸을 더 가면 번호가 너무 커져. 원판 한 바퀴를 빼고 남은 번호만 써 보자. %는 나머지를 구해 줘.",
        "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\ni = abc.index(\"Z\")\nstep = i + 3\nspot = step % 26\nprint(abc[spot])",
        "inputs": [],
        "expected": "C",
        "trace": [
          {
            "line": 1,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "i": "25"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "i": "25",
              "step": "28"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "i": "25",
              "step": "28",
              "spot": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "abc": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              "i": "25",
              "step": "28",
              "spot": "2"
            },
            "output": "C",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "Y에서 세 칸을 가면 어디에 닿을까? 알파벳 한 글자만 써 봐.",
          "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\ni = abc.index(\"Y\")\nstep = i + 3\nspot = step % 26\nprint(abc[spot])",
          "inputs": [],
          "expected": "B",
          "hints": [
            "손가락을 Y에 놓고 Z, A, 그다음까지 가 봐.",
            "24에 3을 더하면 27이야. 27 % 26은 1이니 1번 글자를 찾아봐."
          ],
          "solution": "B"
        },
        "coach": "step이 처음 25를 넘을 때와 spot이 2로 돌아올 때 물어요. 워밍업의 28 % 26을 다시 만나는 순간이에요. 2번 칸은 A, B, C 중 어디일까요?"
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Bug Hunt & Secret Mission",
        "goal": "마지막 글자의 번호를 고치고 BOX를 비밀 단어로 바꾸기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the Last Index",
            "guide": "마지막 글자 Z를 꺼내려는데 IndexError가 났어. 대괄호 안의 숫자 하나만 고쳐 줘.",
            "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nprint(abc[26])",
            "inputs": [],
            "expected": "Z",
            "hints": [
              "IndexError는 그 번호의 칸이 없다는 뜻이야. A가 몇 번이지?",
              "26글자에 0부터 번호를 붙이면 마지막은 25야."
            ],
            "solution": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nprint(abc[25])"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Send a Secret Message",
            "guide": "BOX를 한 글자씩 3칸 앞으로 옮겨 봐. 원판은 26칸이야. ___ 두 곳에 숫자를 넣으면 secret에 글자가 하나씩 붙어.",
            "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nsecret = \"\"\nfor ch in \"BOX\":\n    i = abc.index(ch)\n    spot = (i + ___) % ___\n    secret += abc[spot]\nprint(secret)",
            "inputs": [],
            "expected": "ERA",
            "hints": [
              "첫 빈칸에는 한 글자가 움직일 칸 수, 두 번째에는 한 바퀴의 칸 수를 넣어.",
              "spot = (i + 3) % 26으로 만들어 봐. X는 23번이라서 딱 한 바퀴가 돼."
            ],
            "solution": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nsecret = \"\"\nfor ch in \"BOX\":\n    i = abc.index(ch)\n    spot = (i + 3) % 26\n    secret += abc[spot]\nprint(secret)"
          }
        ],
        "celebrate": "비밀 쪽지 완성! BOX가 ERA로 바뀌었어. 마지막 X가 23번에서 세 칸 움직여 딱 0번 A에 도착했네!",
        "coach": "첫 문제는 실제로 IndexError가 나요. 26은 개수이고 마지막 번호는 25예요. 두 번째 문제에서 X가 어떻게 A가 됐는지 물어보세요. 아이가 원하면 완성 후 BOX를 자기만의 영어 대문자 단어로 바꿔 보세요. 공백 없이 A~Z만 써요."
      }
    ]
  }
];
