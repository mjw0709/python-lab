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
  },
  {
    "id": "unit7",
    "number": 7,
    "title": "Rocket Weather Lab",
    "titleKo": "로켓 발사와 기온 데이터",
    "subject": "Space Science & Data",
    "concepts": [
      "lists",
      "list indexing",
      "len() on a list",
      "adding list items",
      "updating the highest value"
    ],
    "theme": {
      "main": "#101f3d",
      "accent": "#ffae57",
      "soft": "#22446a"
    },
    "words": {
      "above": [
        "higher than something else",
        "~보다 위에"
      ],
      "air": [
        "the mix of gases we breathe",
        "공기"
      ],
      "average": [
        "the total divided by the number of values",
        "평균"
      ],
      "balloon": [
        "a bag of gas that can float in the air",
        "기구, 하늘에 띄우는 큰 풍선"
      ],
      "beside": [
        "right next to something",
        "~ 바로 옆에"
      ],
      "both": [
        "the two of them together",
        "둘 다"
      ],
      "bracket": [
        "one of the marks [ and ] around a list",
        "대괄호 한쪽"
      ],
      "build": [
        "to make something by putting parts together",
        "만들다, 조립하다"
      ],
      "built": [
        "made something by putting parts together",
        "만들었다, build의 과거형"
      ],
      "calm": [
        "with little or no wind",
        "바람이 거의 없는"
      ],
      "celsius": [
        "a way to measure temperature with water freezing at zero",
        "섭씨, 물이 어는 온도를 0도로 정한 온도 단위"
      ],
      "collect": [
        "to gather things and keep them together",
        "모으다, 수집하다"
      ],
      "comma": [
        "a small mark (,) between items in a list",
        "쉼표"
      ],
      "data": [
        "facts or numbers you collect to answer a question",
        "자료, 모은 정보나 숫자"
      ],
      "degree": [
        "a unit for measuring how hot or cold something is",
        "온도를 재는 단위인 도(°)"
      ],
      "delay": [
        "the extra time you wait after the planned start",
        "예정보다 늦어진 시간, 지연"
      ],
      "difference": [
        "how far apart two numbers are",
        "두 수의 차이"
      ],
      "digit": [
        "a single mark from 0 to 9 in a number",
        "수를 이루는 숫자 한 자리"
      ],
      "engine": [
        "the part that pushes a rocket forward",
        "로켓을 밀어 주는 엔진"
      ],
      "far": [
        "so far means up to this moment",
        "so far로 쓰여 지금까지"
      ],
      "flag": [
        "a piece of cloth that moves in the wind",
        "깃발"
      ],
      "food": [
        "things people eat",
        "음식"
      ],
      "game": [
        "an activity you play by following rules",
        "놀이, 여기서는 가상의 실험"
      ],
      "height": [
        "how far something is above the ground",
        "높이"
      ],
      "high": [
        "far above the ground or large in value",
        "높은, 코드에서는 지금까지의 최고 기록"
      ],
      "item": [
        "one value in a list",
        "리스트의 항목 하나"
      ],
      "lab": [
        "a place to try ideas and run experiments",
        "실험실"
      ],
      "launch": [
        "the start of a rocket flight",
        "로켓 발사"
      ],
      "lift": [
        "lift off means to leave the ground",
        "lift off로 쓰여 지면에서 떠오르다"
      ],
      "list": [
        "a group of values kept in a certain order",
        "리스트, 값을 순서대로 모아 둔 것"
      ],
      "nasa": [
        "the US space agency that studies Earth and space",
        "미국 항공우주국"
      ],
      "reading": [
        "one value shown by a measuring tool",
        "한 번 측정한 값"
      ],
      "record": [
        "to write down a result or the result itself",
        "기록하다, 측정 기록"
      ],
      "report": [
        "a short account of what someone found",
        "관측 결과를 정리한 보고서"
      ],
      "rocket": [
        "a vehicle that can carry things into space",
        "로켓"
      ],
      "sensor": [
        "a tool that can measure things like temperature",
        "센서, 기온 같은 값을 재는 장치"
      ],
      "separate": [
        "to show where one item ends and another begins",
        "나누다, 구분하다"
      ],
      "site": [
        "a place where something happens",
        "장소, 여기서는 발사장"
      ],
      "square": [
        "square brackets are the marks [ and ]",
        "square brackets로 쓰여 대괄호"
      ],
      "station": [
        "a place with tools for a special job",
        "관측소, 특정 일을 하는 장소"
      ],
      "study": [
        "to look at something carefully to learn about it",
        "자세히 살펴보다"
      ],
      "team": [
        "a group of people working together",
        "팀, 함께 일하는 사람들"
      ],
      "tell": [
        "to give someone information",
        "알려 주다"
      ],
      "temperature": [
        "how hot or cold something is",
        "온도, 여기서는 기온"
      ],
      "temps": [
        "a short name for a list of temperatures",
        "기온 리스트에 붙인 변수 이름"
      ],
      "tool": [
        "something that helps you do a job",
        "도구, 여기서는 프로그램"
      ],
      "tower": [
        "a tall structure that can hold weather sensors",
        "탑, 여기서는 기상 관측탑"
      ],
      "t": [
        "the name for the current temperature in this loop",
        "반복할 때 지금 꺼낸 기온을 담는 변수"
      ],
      "weather": [
        "what the air and sky are like outside",
        "날씨"
      ],
      "wind": [
        "air moving from one place to another",
        "바람"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Letters and Numbers",
        "goal": "글자의 자리 번호와 합계를 구한 뒤 X를 세 칸 옮기기",
        "items": [
          {
            "kind": "predict",
            "from": "unit6",
            "code": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"\nprint(abc.index(\"Z\"))",
            "inputs": [],
            "expected": "25"
          },
          {
            "kind": "predict",
            "from": "unit5",
            "code": "total = 0\nfor i in range(2, 8, 2):\n    total += i\nprint(total)",
            "inputs": [],
            "expected": "12"
          },
          {
            "kind": "order",
            "from": "unit6",
            "prompt": "X를 세 칸 앞으로 옮겨 A를 출력하자. 알파벳 준비 → X의 번호 찾기 → 새 번호 계산 → 글자 출력 순서야. 네 줄 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"",
                "indent": 0
              },
              {
                "text": "i = abc.index(\"X\")",
                "indent": 0
              },
              {
                "text": "spot = (i + 3) % 26",
                "indent": 0
              },
              {
                "text": "print(abc[spot])",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "A"
          }
        ],
        "coach": "Z는 26번째 글자이고 번호는 25예요. 번호와 개수의 차이를 기억하면 리스트에서도 첫 자리를 찾기 쉬워요. 2번에서 막히면 8에 닿기 전에 어떤 수를 만나는지 물어보세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Rocket Launches and the Weather",
        "goal": "발사장의 평균 기온이 같아도 가장 더웠던 순간이 다를 수 있는 이유 찾기",
        "paragraphs": [
          "The flag beside a rocket does not move. Is the air calm high above the ground, too? Before a rocket lifts off, the launch team checks the weather at different heights. Weather towers and balloons carry sensors that measure the air temperature and wind speed. A NASA team built a Python tool to show this data.",
          "Now imagine a weather station at a rocket launch site. A sensor can collect many temperature readings in a single day. In our game, it takes a reading every 5 minutes. By the end of your first day, you have a long list of numbers. What can they tell you?",
          "Two teams send you their reports. Both give an average temperature of 24 degrees Celsius. Did the air get just as hot at both sites? The same average can hide a big difference in the highest readings. Look at the highest reading on each list. Which site has the higher record?"
        ],
        "predict": {
          "question": "Look at the title. What will you learn about?",
          "choices": [
            "How teams study the weather before a rocket launch",
            "How teams build a rocket engine",
            "How a rocket carries food into space"
          ],
          "answer": 0
        },
        "numberNotes": [
          null,
          {
            "number": "5",
            "note": "가상 기상 관측소에서 기온을 한 번씩 재는 간격(분)"
          },
          {
            "number": "24",
            "note": "두 발사장이 보고한 같은 평균 기온(℃)"
          }
        ],
        "keySentences": [
          "Before a rocket lifts off, the launch team checks the weather at different heights.",
          "A sensor can collect many temperature readings in a single day.",
          "The same average can hide a big difference in the highest readings."
        ],
        "keyReasons": [
          "깃발 옆의 공기만 보고 높은 곳의 날씨까지 알 수 있을까? 이 문장이 답을 주고, 다음 문장이 여러 높이에서 관측하는 방법을 보여 줘.",
          "5분마다 기온을 재면 하루가 끝날 때 긴 목록이 생겨. 그 두 장면을 한 문장으로 설명해 줘.",
          "두 보고서의 평균은 같아. 그래도 가장 더웠을 때의 기온은 다를 수 있다는 말이야. 그래서 마지막 문장에서 최고 기록을 찾아보라고 해."
        ],
        "coach": "첫 문단의 깃발은 상상 장면이에요. NASA 기술보고서 「The Weather Analysis Display (WAND) Tool」 PDF 1쪽에서 발사 당일 파이썬으로 기상 자료를 표시한 사례와 관측탑 및 저해상도 AMPS 기구의 기온·바람 관측을 확인했어요. https://ntrs.nasa.gov/api/citations/20190000739/downloads/20190000739.pdf\n5분 간격과 센서 수, 두 발사장의 측정값과 평균 24℃, 미션의 지연 시간은 모두 실습용 가상 조건이에요. 실제 발사 허용 기준을 정하는 활동은 다루지 않아요. ‘두 팀에 기록 하나씩만 더 보내 달라고 한다면 어떤 기록을 고를래?’라고 물어보세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Same Average, Different Records",
        "goal": "측정 횟수를 계산하고 두 발사장의 평균과 최고 기온 비교하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "In our game, one sensor takes 12 readings each hour. How many readings does it take in 24 hours?",
            "answers": [
              "288"
            ],
            "hint": "12 × 24가 커 보이면 12 × 20과 12 × 4를 따로 구해 더해 봐."
          },
          {
            "id": "q2",
            "prompt": "Each sensor takes 288 readings a day. How many readings do 10 sensors take in 7 days?",
            "answers": [
              "20160"
            ],
            "hint": "센서 10대가 하루에 모으는 기록은 2,880개야. 일주일은 며칠이지?"
          },
          {
            "id": "q3",
            "prompt": "To find the average, add the numbers and divide by how many there are. For 2, 4 and 6, the average is (2 + 4 + 6) ÷ 3 = 4. At Site A, the temperatures are 22℃, 24℃ and 26℃. What is the average in ℃?",
            "answers": [
              "24"
            ],
            "hint": "세 기온을 더하면 72야. 세 번 잰 값이니까 72를 몇으로 나눌까?"
          },
          {
            "id": "q4",
            "prompt": "At Site B, the temperatures are 20℃, 32℃ and 20℃. What is the average in ℃?",
            "answers": [
              "24"
            ],
            "hint": "20이 두 번 있어도 두 번 다 더해. 모두 세 번 측정했어."
          },
          {
            "id": "q5",
            "prompt": "Site A recorded 22℃, 24℃ and 26℃. Site B recorded 20℃, 32℃ and 20℃. Find the highest reading at each site. What is the difference in degrees?",
            "answers": [
              "6"
            ],
            "hint": "가장 큰 수를 하나씩 골라 봐. A는 맨 끝에, B는 가운데에 있어. 두 수의 차이는 얼마일까?"
          }
        ],
        "coach": "3번의 2, 4, 6은 풀이 예시예요. 3번과 4번의 답이 모두 24인 이유를 묻고 싶다면 ‘두 팀이 세 번씩 잰 기온을 모두 더하면 각각 얼마지?’라고 해 보세요. 최고 기록은 26℃와 32℃로 6℃ 차이가 나요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "A List of Temperatures",
        "goal": "기온을 한 줄에 모으기 · 예측할 때 숫자 양쪽에 [ ]도 적어 줘",
        "explain": "A list keeps values in order. Put the values inside square brackets and use commas to separate them.",
        "example": "temps = [22, 24, 26]\nprint(temps)",
        "predicts": [
          {
            "code": "temps = [22]\nprint(temps)",
            "inputs": [],
            "expected": "[22]"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "기온 한 개가 빠졌어. 22와 26 사이에 24를 넣어 세 번의 기록을 완성해 봐.",
          "code": "temps = [22, 26]\nprint(temps)",
          "inputs": [],
          "expected": "[22, 24, 26]",
          "hints": [
            "숫자 사이는 쉼표로 나눠.",
            "첫 줄을 temps = [22, 24, 26]으로 바꿔 봐."
          ],
          "solution": "temps = [22, 24, 26]\nprint(temps)"
        },
        "coach": "22는 숫자 하나이고 [22]는 숫자 한 개가 담긴 리스트예요. 숫자 하나만 예측했으면 바깥의 대괄호를 손으로 짚어 주세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Pick a Reading",
        "goal": "0번부터 세어 원하는 시각의 기온 꺼내기",
        "explain": "The first reading is at index 0, just like the first letter in a string. Use temps[1] for the second reading.",
        "example": "temps = [22, 24, 26]\nprint(temps[0])",
        "block": "[temps] 의 (1) 번째 항목",
        "predicts": [
          {
            "code": "temps = [22, 24, 26]\nprint(temps[1])",
            "inputs": [],
            "expected": "24"
          },
          {
            "code": "temps = [20, 32, 20]\nprint(temps[2])",
            "inputs": [],
            "expected": "20"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "A 발사장의 마지막 기온 26을 출력해 봐. 두 번째 줄의 번호 하나만 바꾸면 돼.",
          "code": "temps = [22, 24, 26]\nprint(temps[0])",
          "inputs": [],
          "expected": "26",
          "hints": [
            "첫 자리는 0번이야. 세 번째 자리까지 세어 봐.",
            "22, 24, 26 아래에 0, 1, 2를 써 보면 26은 2번이야."
          ],
          "solution": "temps = [22, 24, 26]\nprint(temps[2])"
        },
        "coach": "엔트리의 첫 번째 항목과 파이썬의 0번 항목이 같아요. B 발사장의 2번 값이 처음과 같은 20인 것도 짚어 보세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Count the Readings",
        "goal": "수가 몇 자리든 리스트에서는 항목 한 개로 세기",
        "explain": "In a string, len() counts characters. In a list, len() counts items, even if one number has many digits.",
        "example": "temps = [22, 24, 26]\nprint(len(temps))",
        "block": "[temps] 항목 수",
        "predicts": [
          {
            "code": "print(len(\"12345\"))",
            "inputs": [],
            "expected": "5"
          },
          {
            "code": "print(len([12345]))",
            "inputs": [],
            "expected": "1"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "12와 345를 담았어. len()은 몇 개로 셀까?",
          "code": "print(len([12, 345]))",
          "inputs": [],
          "expected": "2",
          "hints": [
            "쉼표 왼쪽과 오른쪽에 숫자가 하나씩 있어.",
            "12가 한 개, 345가 한 개야."
          ],
          "solution": "2"
        },
        "coach": "같은 12345도 따옴표 안에서는 다섯 글자, 대괄호 안에서는 값 한 개예요. 길이가 길어 보이는 수를 써도 측정 횟수는 달라지지 않아요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Add Every Reading",
        "goal": "리스트를 처음부터 끝까지 돌며 모든 기온 더하기",
        "explain": "A for loop puts each reading into t, one at a time. Add t to total inside the loop.",
        "example": "total = 0\nfor t in [2, 4, 6]:\n    total += t\nprint(total)",
        "predicts": [
          {
            "code": "total = 0\nfor t in [22, 24, 26]:\n    total += t\nprint(total)",
            "inputs": [],
            "expected": "72"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "20, 32, 20을 차례로 더하고 싶어. 빠진 마지막 20을 리스트 끝에 넣어 봐.",
          "code": "total = 0\nfor t in [20, 32]:\n    total += t\nprint(total)",
          "inputs": [],
          "expected": "72",
          "hints": [
            "같은 온도도 측정한 횟수만큼 기록해.",
            "두 번째 줄의 리스트를 [20, 32, 20]으로 바꿔 봐."
          ],
          "solution": "total = 0\nfor t in [20, 32, 20]:\n    total += t\nprint(total)"
        },
        "coach": "Unit 6에서는 한 글자씩 꺼냈고 여기서는 숫자 하나씩 꺼내요. t는 지금 읽은 값, total은 지금까지 더한 값이에요. 두 발사장의 합계가 같다는 점을 아이가 발견하는지 보세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Keep the Highest Reading",
        "goal": "새 기온이 더 높을 때만 최고 기록 바꾸기",
        "explain": "The variable high holds the highest temperature so far. Change it only if the new reading is higher.",
        "example": "high = 18\nif 21 > high:\n    high = 21\nprint(high)",
        "block": "만일 <(21) > (high)> 이라면",
        "predicts": [
          {
            "code": "high = 22\nif 26 > high:\n    high = 26\nprint(high)",
            "inputs": [],
            "expected": "26"
          },
          {
            "code": "high = 22\nif 20 > high:\n    high = 20\nprint(high)",
            "inputs": [],
            "expected": "22"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 새 기온과 최고 기록이 같아. 마지막에 어떤 숫자가 보일까?",
          "code": "high = 24\nif 24 > high:\n    high = 24\nprint(high)",
          "inputs": [],
          "expected": "24",
          "hints": [
            "24가 24보다 클까?",
            "같으면 > 조건은 False야. 원래 기록 24가 그대로 남아."
          ],
          "solution": "24"
        },
        "coach": "두 번째 예측에서 20을 골랐다면 ‘20이 나온 순간 22였던 기록을 지워도 될까?’라고 물어보세요. 들여쓴 줄을 건너뛰고도 마지막 print는 실행돼요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Find the Average",
        "goal": "기온을 더하고 측정 횟수로 나누어 A의 평균 구하기",
        "intro": "A 발사장에서 기온을 세 번 쟀어. t에는 지금 읽는 기온, total에는 지금까지 더한 값이 들어가. 마지막에는 len(temps)로 몇 번 쟀는지 세어 나눠. 예를 들어 12 / 3의 출력은 4.0이야.",
        "code": "temps = [22, 24, 26]\ntotal = 0\nfor t in temps:\n    total += t\nprint(total / len(temps))",
        "inputs": [],
        "expected": "24.0",
        "trace": [
          {
            "line": 1,
            "vars": {
              "temps": "[22, 24, 26]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "0",
              "t": "22"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "22",
              "t": "22"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "22",
              "t": "24"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "46",
              "t": "24"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "46",
              "t": "26"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "72",
              "t": "26"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "temps": "[22, 24, 26]",
              "total": "72",
              "t": "26"
            },
            "output": "24.0",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "기온을 두 번만 쟀어. 마지막에 어떤 평균이 나올까? /로 나눈 결과이니 소수점까지 적어 봐.",
          "code": "temps = [20, 26]\ntotal = 0\nfor t in temps:\n    total += t\nprint(total / len(temps))",
          "inputs": [],
          "expected": "23.0",
          "hints": [
            "합은 46이야. 이번에는 몇 번 쟀지?",
            "46을 2로 나누면 23이야. 파이썬의 / 결과는 23.0으로 보여."
          ],
          "solution": "23.0"
        },
        "coach": "첫 기온이 t에 담기는 순간과 두 번째 값까지 더하는 순간을 물어요. 72는 합계이고 24.0은 평균이에요. Unit 1의 /는 나누어떨어져도 소수점이 보인다는 걸 연결해 주세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Find the Highest Temperature",
        "goal": "첫 기온부터 하나씩 비교해 B의 최고 기록 찾기",
        "intro": "B의 평균 기온은 A와 같은 24℃야. 최고 기온도 A의 26℃와 같을까? 첫 기온을 high에 넣고 출발해. 마지막 기온이 더 낮아지면 최고 기록도 내려갈까? 어느 줄을 건너뛰는지 지켜봐. 비교 상자에는 True 또는 False를 써 줘.",
        "code": "temps = [20, 32, 20]\nhigh = temps[0]\nfor t in temps:\n    if t > high:\n        high = t\nprint(high)",
        "inputs": [],
        "expected": "32",
        "trace": [
          {
            "line": 1,
            "vars": {
              "temps": "[20, 32, 20]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "20"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "20",
              "t": "20"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "20",
              "t": "20"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "20",
              "t": "32"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "20",
              "t": "32"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "32",
              "t": "32"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "32",
              "t": "20"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "32",
              "t": "20",
              "20 > 32": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "temps": "[20, 32, 20]",
              "high": "32",
              "t": "20"
            },
            "output": "32",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "마지막에 21을 확인하고 나면 최고 기록은 얼마일까? 숫자 하나만 써 봐.",
          "code": "temps = [19, 27, 21]\nhigh = temps[0]\nfor t in temps:\n    if t > high:\n        high = t\nprint(high)",
          "inputs": [],
          "expected": "27",
          "hints": [
            "기록은 19에서 시작해. 다음 기온 27은 더 높아.",
            "21은 27보다 낮아. high를 바꾸는 줄은 건너뛰어."
          ],
          "solution": "27"
        },
        "coach": "32를 만났을 때의 기록과 마지막 비교의 참·거짓만 물어요. A와 B의 평균은 둘 다 24℃예요. 가장 더웠던 순간은 B가 A보다 6℃ 더 높아요. 아이가 지금 기온 t와 최고 기록 high를 구분하면 충분해요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Bug Hunt: Rocket Launch Delays",
        "goal": "로켓 세 대의 기록에서 가장 긴 지연 시간과 평균 지연 시간 구하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Find the Longest Delay",
            "guide": "로켓 세 대가 각각 5분, 20분, 5분 늦게 출발했어. 가장 긴 시간을 찾는데 5분이 나와. if 줄의 비교 기호 하나만 고쳐 봐.",
            "code": "delays = [5, 20, 5]\nhigh = delays[0]\nfor t in delays:\n    if t < high:\n        high = t\nprint(high)",
            "inputs": [],
            "expected": "20",
            "hints": [
              "high보다 작은 시간이 나올 때 기록을 바꾸고 있어.",
              "if t < high: 에서 <를 >로 바꿔 봐."
            ],
            "solution": "delays = [5, 20, 5]\nhigh = delays[0]\nfor t in delays:\n    if t > high:\n        high = t\nprint(high)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Find the Average Delay",
            "guide": "로켓 한 대가 평균 몇 분 늦었을까? ___ 두 곳만 채워 봐. 첫 칸에는 이번에 더할 값의 이름, 둘째 칸에는 개수를 세는 함수 이름이 들어가.",
            "code": "delays = [5, 20, 5]\ntotal = 0\nfor t in delays:\n    total += ___\nprint(total / ___(delays))",
            "inputs": [],
            "expected": "10.0",
            "hints": [
              "for 다음에 있는 글자가 이번 지연 시간을 받아. 개수를 셀 때는 Level 5를 떠올려 봐.",
              "첫 칸에는 t, 둘째 칸에는 len만 써. 괄호는 이미 있어."
            ],
            "solution": "delays = [5, 20, 5]\ntotal = 0\nfor t in delays:\n    total += t\nprint(total / len(delays))"
          }
        ],
        "celebrate": "발사 기록 분석 완료! 가장 오래 기다린 로켓은 20분, 세 로켓은 평균 10.0분 늦었어. 기온을 살핀 방법이 시간에도 통했네!",
        "coach": "세 로켓의 지연 시간을 분 단위로 정한 가상 자료예요. a는 실행되지만 작은 값을 고르는 버그예요. b에서는 t가 이번 로켓의 지연 시간이고 len(delays)가 로켓의 수라는 점을 아이가 설명해 보면 좋아요."
      }
    ]
  },
  {
    "id": "unit8",
    "number": 8,
    "title": "The Dice Experiment",
    "titleKo": "주사위 실험",
    "subject": "Math & Probability",
    "concepts": [
      "import random",
      "random.randint()",
      "random.seed()",
      "counting rolls",
      "roll == 6"
    ],
    "theme": {
      "main": "#0c3631",
      "accent": "#b8f584",
      "soft": "#16554c"
    },
    "words": {
      "case": [
        "one way things could happen",
        "경우, 상황"
      ],
      "castle": [
        "a large building with strong walls and towers",
        "성"
      ],
      "chance": [
        "how likely something is to happen",
        "가능성, 기회"
      ],
      "dice": [
        "more than one die, used in many games",
        "주사위들, die의 복수형"
      ],
      "die": [
        "a small cube with numbers or dots on its sides",
        "주사위 한 개"
      ],
      "dragon": [
        "a large creature in stories that may breathe fire",
        "이야기 속 용"
      ],
      "early": [
        "before another time or event",
        "이른, 앞선"
      ],
      "equal": [
        "the same in size, number, or amount",
        "같은, 동등한"
      ],
      "equally": [
        "in the same amount or the same way",
        "똑같이"
      ],
      "experiment": [
        "a test you do to find something out",
        "실험"
      ],
      "fair": [
        "giving each number the same chance to appear",
        "각 눈이 나올 가능성이 같은, 공정한"
      ],
      "five": [
        "the number after four and before six",
        "다섯, 5"
      ],
      "gate": [
        "a large door that opens to let you through",
        "성문, 출입문"
      ],
      "hit": [
        "one roll that shows the number you want",
        "원하는 눈이 한 번 나온 것"
      ],
      "import": [
        "to bring tools into your Python program",
        "파이썬에서 쓸 도구를 불러오다"
      ],
      "land": [
        "to come to rest after moving through the air",
        "굴러서 멈추다, 내려앉다"
      ],
      "large": [
        "big in size or number",
        "큰"
      ],
      "let": [
        "to allow someone or something to do a job",
        "~하게 하다"
      ],
      "memory": [
        "the ability to remember what happened before",
        "기억, 기억하는 능력"
      ],
      "must": [
        "to have to do something",
        "반드시 ~해야 하다"
      ],
      "open": [
        "to move a door so you can pass through",
        "열다"
      ],
      "per": [
        "for each one",
        "~마다, ~당"
      ],
      "player": [
        "a person taking part in a game",
        "게임 참가자"
      ],
      "pretend": [
        "made up to act like the real thing",
        "진짜처럼 만든, 가상의"
      ],
      "randint": [
        "a Python tool that picks a whole number at random",
        "정해진 범위에서 정수 하나를 무작위로 뽑는 함수"
      ],
      "random": [
        "picked by chance, like a number on a die",
        "무작위의, 파이썬에서는 무작위로 뽑는 도구 모음"
      ],
      "ready": [
        "all set to begin",
        "준비된"
      ],
      "replay": [
        "to run the same thing again",
        "다시 실행하다, 재생하다"
      ],
      "roll": [
        "to toss a die, or one turn doing this",
        "주사위를 굴리다, 한 번 굴린 결과"
      ],
      "round": [
        "one part of a game that can be repeated",
        "게임이나 실험 한 판"
      ],
      "row": [
        "in a row means one right after another",
        "in a row로 쓰여 연달아"
      ],
      "seed": [
        "a number that sets where a random sequence starts",
        "무작위 수를 뽑는 순서의 출발점을 정하는 시드"
      ],
      "set": [
        "to choose a value for something",
        "정하다, 설정하다"
      ],
      "teach": [
        "to show someone how to do something",
        "가르치다"
      ],
      "test": [
        "a check that gives a yes or no answer",
        "조건이 맞는지 확인하는 검사"
      ],
      "thousand": [
        "ten groups of one hundred",
        "천, 1,000"
      ],
      "top": [
        "the part that faces up",
        "위쪽, 윗면"
      ],
      "trap": [
        "to keep someone in a place they cannot leave",
        "가두다, 빠져나가지 못하게 하다"
      ],
      "wake": [
        "to stop sleeping",
        "잠에서 깨다"
      ],
      "whether": [
        "used to ask if something will happen or not",
        "~인지 아닌지"
      ],
      "appear": [
        "to show up where you can see it",
        "나타나다, 눈이 나오다"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Check the Records",
        "goal": "기록에서 한 값 꺼내기, 합계 구하기, 최고 기록 바꾸기",
        "items": [
          {
            "kind": "predict",
            "from": "unit7",
            "code": "temps = [20, 32, 20]\nprint(temps[1])",
            "inputs": [],
            "expected": "32"
          },
          {
            "kind": "predict",
            "from": "unit5",
            "code": "total = 0\nfor i in range(2, 8, 2):\n    total += i\nprint(total)",
            "inputs": [],
            "expected": "12"
          },
          {
            "kind": "order",
            "from": "unit7",
            "prompt": "기록은 22에서 시작해. 새 기온 26이 더 높으면 기록을 바꾸고, 마지막에 최고 기록을 출력해 봐. 기록을 바꾸는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "high = 22",
                "indent": 0
              },
              {
                "text": "if 26 > high:",
                "indent": 0
              },
              {
                "text": "high = 26",
                "indent": 1
              },
              {
                "text": "print(high)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "26"
          }
        ],
        "coach": "지난 기온 기록으로 시작해요. 2번은 2, 4, 6을 모두 더해요. 나중에 같은 수를 놓고 개수만 셀 때 무엇이 달라지는지 연결해 주세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Dragon and the Dice",
        "goal": "다섯 번 동안 6이 안 나오면 마지막에는 꼭 6이 나올지 생각해 보기",
        "paragraphs": [
          "You are trapped in a castle with a sleeping dragon. To open the gate, you must roll a six before the dragon wakes up. You get 6 tries. Your first five rolls are two, five, one, three, and one. Does the last roll have to be a six?",
          "The die has no memory of your earlier rolls. Each roll of a fair die gives every side the same chance to land on top. You could roll the same number twice in a row. You could even use up all your tries without a single six.",
          "How long would it take to roll a die 6,000 times by hand? A computer can roll a pretend die and count the sixes for you. Imagine making a mark on paper for each six. Can you teach Python when to add a mark and when to skip it?"
        ],
        "predict": {
          "question": "What will you try to find out in this story?",
          "choices": [
            "How long a dragon can sleep",
            "Whether a six must appear in six rolls",
            "How to build a castle gate"
          ],
          "answer": 1
        },
        "numberNotes": [
          {
            "number": "6",
            "note": "용이 깨기 전까지 주사위를 굴릴 수 있는 총횟수"
          },
          null,
          {
            "number": "6,000",
            "note": "컴퓨터로 주사위를 굴려 보려는 총횟수"
          }
        ],
        "keySentences": [
          "Does the last roll have to be a six?",
          "Each roll of a fair die gives every side the same chance to land on top.",
          "A computer can roll a pretend die and count the sixes for you."
        ],
        "keyReasons": [
          "앞의 다섯 번에 6이 한 번도 안 나왔어. 이 질문을 읽으면 마지막 기회에 무엇을 알아보고 싶은지 알 수 있어.",
          "같은 눈이 또 나올 수도 있고 6이 끝까지 안 나올 수도 있어. 두 가지 일이 모두 가능한 이유를 설명하는 문장이야.",
          "손으로 수천 번 굴리는 문제를 어떻게 해결할지 알려 줘. 컴퓨터가 주사위를 굴리고 6의 횟수도 세어 줄 수 있대."
        ],
        "coach": "영국 오픈대학교 OpenLearn 「Dice rolls and probability」에서 공정한 육면체 주사위의 각 눈이 나올 가능성이 같고 앞선 결과가 다음 눈에 영향을 주지 않는다는 내용을 확인했어요. https://www.open.edu/openlearn/mod/oucontent/view.php?id=140372&section=_unit2.2.1\n용과 성문, 여섯 번의 기회, 6,000번 실험과 수학 문제의 시간·인원은 가상 설정이에요. 첫 다섯 눈은 이 수업의 파이썬에서 시드 1로 실행한 결과예요. 여섯 번째 눈은 L5 선택 도전에서 확인할 수 있어요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: How Many Rolls?",
        "goal": "손으로 굴리면 걸리는 시간과 여섯 눈이 똑같이 나올 때의 횟수 구하기 · 숫자만 써 줘",
        "questions": [
          {
            "id": "q1",
            "prompt": "In one round, 12 players each roll a die 50 times. How many rolls are there in one round?",
            "answers": [
              "600"
            ],
            "hint": "한 명이 50번씩이야. 10명이 굴린 횟수에 2명이 굴린 횟수를 더해 봐."
          },
          {
            "id": "q2",
            "prompt": "Each round has 600 rolls in all. How many rolls are there in 10 rounds?",
            "answers": [
              "6000"
            ],
            "hint": "한 묶음이 600번이야. 같은 묶음이 열 개 있으면 얼마지?"
          },
          {
            "id": "q3",
            "prompt": "One player rolls a die 6,000 times by hand. Each roll takes 2 seconds. How many seconds does the player need?",
            "answers": [
              "12000"
            ],
            "hint": "한 번에 2초니까 6,000초가 두 묶음이야."
          },
          {
            "id": "q4",
            "prompt": "The rolls take 12,000 seconds. There are 60 seconds in a minute. How many minutes is that?",
            "answers": [
              "200"
            ],
            "hint": "6,000초가 100분이야. 12,000초는 그 두 배니까 몇 분일까?"
          },
          {
            "id": "q5",
            "prompt": "Imagine that all 6 numbers appear equally often in 6,000 rolls. How many times does the number 6 appear in that case?",
            "answers": [
              "1000"
            ],
            "hint": "1부터 6까지 상자가 여섯 개야. 6,000개의 기록을 똑같이 나누면 한 상자에 몇 개가 들어갈까?"
          }
        ],
        "coach": "4번은 분으로만 답해요. 5번에서는 모든 눈이 똑같이 나왔다고 가정해요. 1,000은 마지막 실험과 비교할 기준이에요. 실제로 몇 번 나올지는 미리 알려 주지 마세요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Get the Dice Ready",
        "goal": "import로 주사위에 쓸 도구 불러오기",
        "explain": "Use import random to get the tools for our dice game. Only print shows a message here.",
        "example": "import random\nprint(\"Go!\")",
        "predicts": [
          {
            "code": "import random\nprint(\"Ready\")",
            "inputs": [],
            "expected": "Ready"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "주사위 도구의 이름이 빠졌어. 첫 줄의 ___를 채워서 Go!가 나오게 해 봐.",
          "code": "import ___\nprint(\"Go!\")",
          "inputs": [],
          "expected": "Go!",
          "hints": [
            "맨 위 예제의 첫 줄을 봐. import 뒤에 어떤 이름이 있지?",
            "밑줄 세 개를 지우고 random을 넣어 봐."
          ],
          "solution": "import random\nprint(\"Go!\")"
        },
        "coach": "import random을 실행해도 그 말이 출력되지는 않아요. “주사위 도구를 준비하는 줄과 화면에 글자를 보여 주는 줄은 각각 어디지?”라고 물어보세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Roll a Die",
        "goal": "randint로 뽑을 수 있는 수 찾기 · seed 줄은 다음에 배워. 오늘은 양 끝의 수를 봐.",
        "explain": "Use random.randint(1, 6) to pick a whole number from 1 to 6. Both ends count, so the number can be 1 or 6.",
        "example": "import random\nprint(random.randint(1, 6))",
        "block": "(1) 부터 (6) 사이의 무작위 수",
        "predicts": [
          {
            "code": "import random\nrandom.seed(37)\nprint(random.randint(6, 6))",
            "inputs": [],
            "expected": "6"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "예측에서는 양쪽 끝이 모두 6이었어. 이제 진짜처럼 1부터 6까지 뽑아 봐. 실행 버튼을 여러 번 눌러도 좋아.",
          "code": "import random\nprint(random.randint(1, 6))",
          "inputs": [],
          "expected": "",
          "hints": [
            "숫자 하나가 나올 때마다 한 번 굴린 거야.",
            "같은 숫자가 연달아 나와도 괜찮아."
          ],
          "solution": "1부터 6까지의 수 중 하나가 나와. 같은 눈이 또 나올 수도 있어."
        },
        "coach": "예측 코드의 seed 줄은 다음 레벨에서 살펴볼 실험 설정이에요. 양 끝이 6이면 가능한 수는 6 하나예요. 자유 실험은 시드를 고정하지 않아 같은 눈이 다시 나올 수도, 다른 눈이 나올 수도 있어요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Replay the Rolls",
        "goal": "같은 시드로 다시 굴리기 · 시드 37로 처음 굴리면 6이 나와",
        "explain": "A seed tells Python where to start. Use the same seed and run the same code to see the same numbers again.",
        "example": "import random\nrandom.seed(37)\nprint(random.randint(1, 6))",
        "predicts": [
          {
            "code": "import random\nrandom.seed(37)\nroll = random.randint(1, 6)\nprint(roll)",
            "inputs": [],
            "expected": "6"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "성문 앞의 마지막 눈을 확인하자! 시드 1로 두 번 실행해서 여섯 줄을 비교해 봐. 이번엔 seed(1)의 1만 37로 바꾸면 6이 몇 번 나올까?",
          "code": "import random\nrandom.seed(1)\nfor i in range(6):\n    print(random.randint(1, 6))",
          "inputs": [],
          "expected": "",
          "hints": [
            "맨 아래 줄이 여섯 번째 눈이야. 같은 설정으로 한 번 더 눌러 봐.",
            "두 번째 줄만 바꿔. 1과 37을 해 봤다면 시드 2도 해 봐."
          ],
          "solution": "시드 1 → 2, 5, 1, 3, 1, 4 / 시드 37 → 6, 5, 1, 5, 6, 6 / 시드 2 → 1, 1, 1, 3, 2, 6"
        },
        "coach": "37은 실험을 시작할 위치를 정해 줘요. 결과를 계산해 맞힐 필요가 없어 처음 나온 눈을 목표에 밝혔어요. 시드는 반복문 위에서 한 번만 설정해요. 같은 환경에서 같은 순서로 뽑아야 재현돼요. 파이썬 3.12 공식 문서 https://docs.python.org/ko/3.12/library/random.html"
      },
      {
        "n": 6,
        "type": "concept",
        "title": "One Mark per Roll",
        "goal": "hits에 주사위를 굴린 횟수 세기 · 한 번 굴릴 때마다 1을 더해",
        "explain": "Start with zero marks. Add one mark for each roll, even when the number on the die is large.",
        "example": "hits = 0\nfor roll in [6, 6]:\n    hits += 1\nprint(hits)",
        "block": "[hits] 에 (1) 만큼 더하기",
        "predicts": [
          {
            "code": "hits = 0\nfor roll in [2, 4, 6]:\n    hits += 1\nprint(hits)",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "주사위를 네 번 굴렸는데 눈을 전부 더하고 있어. 세 번째 줄에서 더하는 것만 바꿔서 횟수 4가 나오게 해 봐.",
          "code": "hits = 0\nfor roll in [6, 2, 5, 6]:\n    hits += roll\nprint(hits)",
          "inputs": [],
          "expected": "4",
          "hints": [
            "눈이 6이어도 한 번 굴린 거야.",
            "hits += roll을 hits += 1로 바꿔 봐."
          ],
          "solution": "hits = 0\nfor roll in [6, 2, 5, 6]:\n    hits += 1\nprint(hits)"
        },
        "coach": "워밍업에서 더한 2, 4, 6을 다시 써요. 눈의 합은 12이고 횟수는 3이에요. 같은 숫자에서 질문이 달라지면 더할 값이 달라진다는 걸 발견하면 돼요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Is It a Six?",
        "goal": "6이 맞으면 True, 아니면 False라고 쓰기 · 첫 글자는 대문자야",
        "explain": "The test roll == 6 asks if the roll is a six. Python prints True for yes and False for no.",
        "example": "roll = 2\nprint(roll == 6)",
        "block": "(roll) = (6)",
        "predicts": [
          {
            "code": "roll = 6\nprint(roll == 6)",
            "inputs": [],
            "expected": "True"
          },
          {
            "code": "roll = 5\nprint(roll == 6)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 6이 나오면 문이 열리는 게임이야. 눈이 1이면 비교 결과가 뭘까?",
          "code": "roll = 1\nprint(roll == 6)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "등호 두 개는 같은지 묻는 표시야.",
            "1과 6은 달라. 첫 글자가 대문자인 False야."
          ],
          "solution": "False"
        },
        "coach": "등호 하나는 값을 담는 기호이고 두 개는 같은지 묻는 기호예요. 다음 레벨에서는 True일 때만 표시를 하나 더해요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Count Only the Sixes",
        "goal": "리스트에서 6을 만났을 때만 표시 하나 더하기",
        "intro": "roll은 지금 나온 눈, hits는 지금까지 6이 나온 횟수야. 6이 나오면 종이에 선을 하나 긋듯이 hits에 1을 더해. 가운데 5를 만날 때 어느 줄을 건너뛸까?",
        "code": "hits = 0\nfor roll in [6, 5, 6]:\n    if roll == 6:\n        hits += 1\nprint(hits)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "hits": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "hits": "0",
              "roll": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hits": "0",
              "roll": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hits": "1",
              "roll": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "hits": "1",
              "roll": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hits": "1",
              "roll": "5",
              "5 == 6": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "hits": "1",
              "roll": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hits": "1",
              "roll": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hits": "2",
              "roll": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "hits": "2",
              "roll": "6"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "세 번 다 성문이 열리지 않았어. 마지막에 hits는 얼마일까?",
          "code": "hits = 0\nfor roll in [2, 5, 1]:\n    if roll == 6:\n        hits += 1\nprint(hits)",
          "inputs": [],
          "expected": "0",
          "hints": [
            "hits는 0에서 시작해.",
            "6이 하나도 없으니 1을 더하는 줄이 한 번도 실행되지 않아."
          ],
          "solution": "0"
        },
        "coach": "Unit 7의 리스트 순회, L7의 비교, L6의 한 번씩 세기를 연결해요. 첫 번째 6에서 한 번 세고 5에서는 세는 줄을 건너뛰어요. “같은 6이 또 나오면 다시 세어야 할까?”라고 물어보세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Let Python Roll the Die",
        "goal": "파이썬이 뽑은 눈을 보고 6이 나온 횟수 세기",
        "intro": "이번에는 리스트 대신 컴퓨터가 주사위를 두 번 굴려. 첫 두 줄은 실험 준비야. i는 0부터 시작하는 반복 번호야. roll에 눈이 나타나면 6인지 확인하고, 맞을 때만 hits를 올려 봐.",
        "code": "import random\nrandom.seed(37)\nhits = 0\nfor i in range(2):\n    roll = random.randint(1, 6)\n    if roll == 6:\n        hits += 1\nprint(hits)",
        "inputs": [],
        "expected": "1",
        "trace": [
          {
            "line": 1,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hits": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hits": "0",
              "i": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "hits": "0",
              "i": "0",
              "roll": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "hits": "0",
              "i": "0",
              "roll": "6",
              "6 == 6": "True"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 7,
            "vars": {
              "hits": "1",
              "i": "0",
              "roll": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "hits": "1",
              "i": "1",
              "roll": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "hits": "1",
              "i": "1",
              "roll": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "hits": "1",
              "i": "1",
              "roll": "5",
              "5 == 6": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "hits": "1",
              "i": "1",
              "roll": "5"
            },
            "output": "1",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "먼저 여섯 번 굴려 봐. 더 해 보고 싶으면 range(6)의 6만 60이나 600으로 바꿔 봐. 마지막 미션 뒤에 돌아와 6000, 60000도 시험해 볼 수 있어.",
          "code": "import random\nrandom.seed(37)\nhits = 0\nfor i in range(6):\n    roll = random.randint(1, 6)\n    if roll == 6:\n        hits += 1\nprint(hits)",
          "inputs": [],
          "expected": "",
          "hints": [
            "네 번째 줄의 range 안 숫자만 바꿔. 숫자에는 쉼표를 넣지 마.",
            "randint(1, 6)은 주사위의 눈이야. if 줄의 6도 그대로 두면 6이 나온 횟수를 셀 수 있어."
          ],
          "solution": "6번 → 3회 / 60번 → 13회 / 600번 → 99회 / 6,000번 → 976회 / 60,000번 → 9998회"
        },
        "coach": "Unit 4에서 반복한 횟수만큼 L4~5의 주사위를 굴리고 L8의 방법으로 6만 세어요. 눈이 나온 다음에만 예측을 물어요. 시드 37의 첫 두 눈은 6과 5예요. 자유 실험은 같은 순서의 앞부분을 점점 길게 보는 활동이에요. 6번 → 3회 / 60번 → 13회 / 600번 → 99회 / 6,000번 → 976회 / 60,000번 → 9998회예요. 여러 번 돌려도 자동으로 똑같이 나뉘지는 않아요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Dragon Wakes Up",
        "goal": "6번과 6,000번을 굴려 6이 나온 횟수를 각각 확인하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the Dice Game",
            "guide": "시드 37로 성문 열기에 다시 도전해 보자. 먼저 실행해 봐. 주사위를 굴리는 함수 이름에 글자 하나가 빠졌어. 그 한 글자만 넣고 6이 몇 번 나왔는지 확인해 봐.",
            "code": "import random\nrandom.seed(37)\nhits = 0\nfor i in range(6):\n    roll = random.randit(1, 6)\n    if roll == 6:\n        hits += 1\nprint(hits)",
            "inputs": [],
            "expected": "3",
            "hints": [
              "roll = 으로 시작하는 줄을 L9와 비교해 봐.",
              "randit의 마지막 t 바로 앞에 n을 넣어. randint가 되면 돼."
            ],
            "solution": "import random\nrandom.seed(37)\nhits = 0\nfor i in range(6):\n    roll = random.randint(1, 6)\n    if roll == 6:\n        hits += 1\nprint(hits)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Try Six Thousand Rolls",
            "guide": "이번에는 6,000번 굴려서 6이 몇 번 나오는지 세어 보자. 빈칸 두 곳에 숫자만 넣어. 모두 똑같이 나왔다면 1,000번이겠지. 실제 결과도 같을까?",
            "code": "import random\nrandom.seed(37)\nhits = 0\nfor i in range(___):\n    roll = random.randint(1, 6)\n    if roll == ___:\n        hits += 1\nprint(hits)",
            "inputs": [],
            "expected": "976",
            "hints": [
              "range에는 굴릴 횟수, == 오른쪽에는 찾을 눈을 써.",
              "위에는 쉼표 없이 6000, 아래에는 6을 넣어 봐."
            ],
            "solution": "import random\nrandom.seed(37)\nhits = 0\nfor i in range(6000):\n    roll = random.randint(1, 6)\n    if roll == 6:\n        hits += 1\nprint(hits)"
          }
        ],
        "celebrate": "성문이 열렸어! 6번 굴려서 6이 3번 나왔고, 6,000번 굴려서는 976번 나왔어. 똑같이 나눴을 때보다 24번 적네. 매번 기회가 같아도 결과가 꼭 똑같이 나뉘지는 않아.",
        "coach": "시드 37로 6번 굴리면 6은 3번, 6,000번 굴리면 976번 나와요. 첫 실험에서 6번 중 절반이 6이었어도 다음 5,994번까지 절반일 필요는 없어요. 한 실험에서 1,000과 차이가 났다는 사실만으로 주사위가 불공정하다고 결론 내리지는 않아요. 더 궁금해하면 L9 선택 도전에서 시드나 횟수 중 하나만 바꿔 보세요."
      }
    ]
  },
  {
    "id": "unit9",
    "number": 9,
    "title": "Insect Survey",
    "titleKo": "곤충 조사단",
    "subject": "Nature & Data",
    "concepts": [
      "[]",
      "append()",
      "in",
      "counting matches",
      "smallest value"
    ],
    "theme": {
      "main": "#27381b",
      "accent": "#e2ee73",
      "soft": "#43562d"
    },
    "words": {
      "apart": [
        "tell apart means to see how things are different",
        "tell apart로 쓰여 구별하다"
      ],
      "append": [
        "add one new item at the end of a list",
        "리스트 맨 뒤에 항목 하나를 붙이다"
      ],
      "beetle": [
        "an insect with hard covers over its wings",
        "딱정벌레"
      ],
      "clear": [
        "easy to see without guessing",
        "선명한"
      ],
      "closely": [
        "with care so you see small details",
        "자세히"
      ],
      "dark": [
        "with very little light",
        "어두운"
      ],
      "draw": [
        "to make a picture with a pen or pencil",
        "그리다"
      ],
      "eight": [
        "the number after seven",
        "여덟"
      ],
      "fit": [
        "to be small enough for a space",
        "공간 안에 들어가다"
      ],
      "follow": [
        "to go through something in order",
        "차례로 따라가다"
      ],
      "help": [
        "to make a job easier",
        "돕다"
      ],
      "home": [
        "the place where an animal lives",
        "동물이 사는 곳"
      ],
      "insect": [
        "an animal with six legs as an adult",
        "곤충"
      ],
      "leaf": [
        "a flat green part of a plant",
        "잎"
      ],
      "leg": [
        "a body part used for walking",
        "다리"
      ],
      "low": [
        "the smaller count we keep so far",
        "지금까지의 가장 작은 기록"
      ],
      "map": [
        "a picture that shows where things are",
        "지도"
      ],
      "match": [
        "a record that fits the rule you chose",
        "조건에 맞는 기록"
      ],
      "notebook": [
        "a small book for writing notes",
        "공책"
      ],
      "park": [
        "a place outside with trees and paths",
        "공원"
      ],
      "photo": [
        "a picture made with a camera",
        "사진"
      ],
      "share": [
        "to divide something among people or groups",
        "나누어 갖다"
      ],
      "spider": [
        "a small animal with eight legs",
        "거미"
      ],
      "stay": [
        "to keep the same place or order",
        "그대로 있다"
      ],
      "survey": [
        "a way to collect facts by looking and counting",
        "조사"
      ],
      "tiny": [
        "very small",
        "아주 작은"
      ],
      "want": [
        "to wish to have or find something",
        "원하다"
      ],
      "zone": [
        "one part of a larger place",
        "구역"
      ],
      "rule": [
        "a condition that tells you what to include",
        "규칙, 고르는 기준"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Follow the Records",
        "goal": "지난 기록을 읽고 순서대로 계산하기",
        "items": [
          {
            "kind": "predict",
            "from": "unit7",
            "code": "legs = [6, 8, 6]\nprint(legs[1])",
            "inputs": [],
            "expected": "8"
          },
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print((18 + 6) / 3)",
            "inputs": [],
            "expected": "8.0"
          },
          {
            "kind": "order",
            "from": "unit8",
            "prompt": "6이 나온 횟수를 세어 봐. if 줄은 → 한 번, 1을 더하는 줄은 → 두 번 눌러 줘. 출력은 반복이 끝난 뒤야.",
            "lines": [
              {
                "text": "hits = 0",
                "indent": 0
              },
              {
                "text": "for roll in [5, 3, 6]:",
                "indent": 0
              },
              {
                "text": "if roll == 6:",
                "indent": 1
              },
              {
                "text": "hits += 1",
                "indent": 2
              },
              {
                "text": "print(hits)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "1"
          }
        ],
        "coach": "두 번째 답은 /를 써서 8.0이에요. 마지막에는 6이 나온 횟수만 세어요. 이 방법을 다리 수 조사에 다시 써요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Insect Survey",
        "goal": "공원 기록에서 다 자란 곤충과 거미를 구별할 단서 찾기",
        "paragraphs": [
          "A tiny animal runs across your notebook in the park. Is it an insect or a spider? It stops just long enough for a photo. A clear photo can help you count the legs. Your team has pictures of adult insects and spiders, and you can see every leg.",
          "Look closely at a beetle and a spider. An adult insect has 6 legs. A spider has eight legs. The beetle and the spider may both fit on a leaf, but the number of legs gives you a way to tell them apart.",
          "Your team takes 300 photos in one day. How will you find the insect photos again? Keep a list of the leg counts in photo order. Each time you check a picture, write down the number of legs. Now a computer can help you pick out the records you want."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to draw a map of a park",
            "How spiders build their homes",
            "How to use leg counts to find insect photos"
          ],
          "answer": 2
        },
        "keySentences": [
          "A clear photo can help you count the legs.",
          "An adult insect has 6 legs.",
          "Keep a list of the leg counts in photo order."
        ],
        "numberNotes": [
          null,
          {
            "number": "6",
            "note": "다 자란 곤충 한 마리의 다리 수"
          },
          {
            "number": "300",
            "note": "조사팀이 하루 동안 찍은 사진 수"
          }
        ],
        "keyReasons": [
          "작은 동물이 멈춘 순간 사진을 찍은 이유가 나와. 사진을 보면 다리를 하나씩 셀 수 있어.",
          "딱정벌레가 곤충인 걸 확인할 기준이야. 다음 문장에서는 거미의 다리 수와 비교할 수 있어.",
          "사진 순서대로 다리 수를 적으면 나중에 컴퓨터로 원하는 기록을 고를 수 있어."
        ],
        "coach": "미국 코넬대 협동지도사업단의 Basic Entomology for Identification, Legs 항목에서 성충의 다리 6개와 거미의 다리 8개를 확인했어요. https://dlc.cce.cornell.edu/pluginfile.php/376914/mod_resource/content/1/Basic%20Entomology%20for%20Identification.pdf\n조사 대상은 다리가 온전하고 모두 보이는 성충과 거미로 한정했어요. 다리 수만으로 모든 동물을 분류하는 활동은 아니에요. 공원과 사진 수, 수학 자료는 가상이에요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Check the Photos",
        "goal": "조사 기록에서 읽을 수 없는 사진을 빼고 팀별로 나누기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "Each of 12 people takes 25 photos. How many photos do they take in all?",
            "answers": [
              "300"
            ],
            "hint": "4명이 찍으면 100장이야. 12명은 네 명씩 몇 묶음일까?"
          },
          {
            "id": "q2",
            "prompt": "The team takes 300 photos a day for 6 days. How many photos does it take in all?",
            "answers": [
              "1800"
            ],
            "hint": "하루치 300장을 여섯 묶음 모아 봐."
          },
          {
            "id": "q3",
            "prompt": "Of the 1,800 photos, 275 are too dark to use. How many can the team use?",
            "answers": [
              "1525"
            ],
            "hint": "300장을 먼저 빼면 25장을 너무 많이 뺀 거야."
          },
          {
            "id": "q4",
            "prompt": "Five teams share 1,525 clear photos equally. How many photos does each team get?",
            "answers": [
              "305"
            ],
            "hint": "1,500장과 25장을 따로 다섯 팀에 나눠 봐."
          },
          {
            "id": "q5",
            "prompt": "One team has 305 photos. Of these, 238 show insects. All the other photos show spiders. How many show spiders?",
            "answers": [
              "67"
            ],
            "hint": "238에서 300까지 몇 장이지? 거기에 5장을 더해 봐."
          }
        ],
        "coach": "앞 문제를 틀려도 필요한 수를 다시 줬어요. 5번의 238장은 다섯 팀 중 한 팀이 확인한 수예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "An Empty List",
        "goal": "기록을 담기 전 빈 리스트 만들기",
        "explain": "An empty list has nothing inside its brackets. How many items can you count?",
        "example": "legs = []\nprint(legs)",
        "predicts": [
          {
            "code": "legs = []\nprint(len(legs))",
            "inputs": [],
            "expected": "0"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "0 하나를 기록했어. 기록은 몇 개야?",
          "code": "legs = [0]\nprint(len(legs))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "대괄호 안에 숫자가 보이니?",
            "0도 값 한 개야."
          ],
          "solution": "1"
        },
        "coach": "빈칸과 숫자 0의 차이를 느끼면 충분해요. [0]은 개수 비교용이에요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Add One Record",
        "goal": "append로 맨 뒤에 기록 하나 붙이기",
        "explain": "Use append to add one item to the end of a list. The other items stay in order.",
        "example": "legs = [6]\nlegs.append(8)\nprint(legs)",
        "block": "(8) 항목을 [legs] 에 추가하기",
        "predicts": [
          {
            "code": "counts = []\ncounts.append(4)\ncounts.append(7)\nprint(counts[1])",
            "inputs": [],
            "expected": "7"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "거미 사진도 한 장 있어. 마지막에 다리 수 8을 넣어 봐.",
          "code": "legs = [6]\nlegs.append(___)\nprint(legs)",
          "inputs": [],
          "expected": "[6, 8]",
          "hints": [
            "마지막에 붙일 숫자를 괄호 안에 써.",
            "밑줄 자리에 8을 넣어."
          ],
          "solution": "legs = [6]\nlegs.append(8)\nprint(legs)"
        },
        "coach": "예측의 4와 7은 두 구역에서 찍은 사진 수예요. 처음 넣은 수는 0번 자리에 있어요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Is It in the List?",
        "goal": "in으로 기록에 원하는 값이 있는지 확인하기",
        "explain": "Use in to check if a value is in a list. One match is enough for True.",
        "example": "print(8 in [6, 6])",
        "block": "[legs] 에 (6) 이 포함되어 있는가?",
        "predicts": [
          {
            "code": "print(6 in [8, 6])",
            "inputs": [],
            "expected": "True"
          },
          {
            "code": "print(8 in [6, 6, 6])",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "6이 두 번 들어 있어. 답은 True일까, False일까?",
          "code": "print(6 in [6, 8, 6])",
          "inputs": [],
          "expected": "True",
          "hints": [
            "하나라도 있는지 묻고 있어.",
            "한 번 이상 나오면 True야."
          ],
          "solution": "True"
        },
        "coach": "for 안의 in은 차례로 꺼낼 때 썼어요. 여기서는 포함 여부만 확인해요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Count the Matches",
        "goal": "조건에 맞을 때만 1 더하기 · 예측의 hits는 지금까지 센 사진 묶음 수야",
        "explain": "Add one for each photo that matches your rule. Count the photos, not the legs.",
        "example": "hits = 0\nfor legs in [6, 8, 6]:\n    if legs == 6:\n        hits += 1",
        "predicts": [
          {
            "code": "hits = 1\nif 6 in [6, 8]:\n    hits += 1\nprint(hits)",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 거미 사진이 든 묶음을 세어. 이미 두 묶음이고 새 묶음에 8이 있을까?",
          "code": "hits = 2\nif 8 in [6, 6]:\n    hits += 1\nprint(hits)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "조건이 맞아야 1을 더해.",
            "거미 사진이 없으니까 2 그대로야."
          ],
          "solution": "2"
        },
        "coach": "예제는 Unit 8의 세기예요. 예측에서는 이미 한 묶음을 센 상태에서 새 묶음에 6이 있는지 확인해요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Find the Smallest Count",
        "goal": "두 구역의 사진 수 중 작은 값 남기기",
        "explain": "Keep the smaller count in low. Change it only when the new count is smaller.",
        "example": "low = 7\nif 5 < low:\n    low = 5\nprint(low)",
        "block": "만일 <(5) < (low)> 이라면",
        "predicts": [
          {
            "code": "low = 7\nif 4 < low:\n    low = 4\nprint(low)",
            "inputs": [],
            "expected": "4"
          },
          {
            "code": "low = 7\nif 9 < low:\n    low = 9\nprint(low)",
            "inputs": [],
            "expected": "7"
          }
        ],
        "challenge": null,
        "coach": "Unit 7 최고 기록의 부등호 방향을 뒤집었어요. 작은 값을 찾을 때도 첫 기록부터 시작해요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Keep the Insect Records",
        "goal": "다리 수가 6인 기록만 새 리스트에 넣기",
        "intro": "세 사진의 다리 수는 6, 8, 6이야. 조건 상자에 True나 False를 써 봐. 마지막에 남는 기록 수는 몇 개일까?",
        "code": "kept = []\nfor legs in [6, 8, 6]:\n    if legs == 6:\n        kept.append(legs)\nprint(len(kept))",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "kept": "[]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "kept": "[]",
              "legs": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "kept": "[]",
              "legs": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "kept": "[6]",
              "legs": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "kept": "[6]",
              "legs": "8"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "kept": "[6]",
              "legs": "8",
              "8 == 6": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "kept": "[6]",
              "legs": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "kept": "[6]",
              "legs": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "kept": "[6, 6]",
              "legs": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "kept": "[6, 6]",
              "legs": "6"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "사진을 한 장 더 넣으면 몇 장이 될까?",
          "code": "kept = [6, 6]\nkept.append(6)\nprint(len(kept))",
          "inputs": [],
          "expected": "3",
          "hints": [
            "새 기록도 한 장이야.",
            "두 장에 한 장을 더해."
          ],
          "solution": "3"
        },
        "coach": "리스트 순회, 조건 확인, append를 연결해요. 같은 값도 사진이 다르면 다시 넣어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Check the Survey Zones",
        "goal": "조사 구역 2번과 5번에서 찍은 사진만 세기",
        "intro": "사진마다 찍은 구역 번호가 적혀 있어. 2번이나 5번 구역이면 hits를 올려. 3번 구역은 어떻게 될까?",
        "code": "hits = 0\nfor zone in [2, 3, 5]:\n    if zone in [2, 5]:\n        hits += 1\nprint(hits)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "hits": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "hits": "0",
              "zone": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hits": "0",
              "zone": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hits": "1",
              "zone": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "hits": "1",
              "zone": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hits": "1",
              "zone": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "hits": "1",
              "zone": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hits": "1",
              "zone": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hits": "2",
              "zone": "5"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "hits": "2",
              "zone": "5"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3번 구역도 조사 대상에 넣었어. 이제 몇 장일까?",
          "code": "hits = 0\nfor zone in [2, 3, 5]:\n    if zone in [2, 3, 5]:\n        hits += 1\nprint(hits)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "세 구역 모두 대상이야.",
            "세 번 모두 1을 더해."
          ],
          "solution": "3"
        },
        "coach": "리스트 순회, in, 조건에 맞는 횟수 세기를 연결해요. 구역 번호와 다리 수를 구분해 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Save the Survey",
        "goal": "세 장 모두 기록하고 거미 사진이 있는지 확인하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Save Every Photo",
            "guide": "사진은 세 장인데 한 장만 남았어. 에러는 안 나. 먼저 실행해 보고, 반복할 때마다 실행돼야 하는데 밖에 나와 있는 줄을 찾아봐.",
            "code": "legs = [6, 8, 6]\nphotos = []\nfor i in range(3):\n    count = legs[i]\nphotos.append(count)\nprint(len(photos))",
            "inputs": [],
            "expected": "3",
            "hints": [
              "photos.append 앞에 공백 네 칸을 넣어 봐.",
              "다섯 번째 줄을 count 줄과 나란히 맞춰."
            ],
            "solution": "legs = [6, 8, 6]\nphotos = []\nfor i in range(3):\n    count = legs[i]\n    photos.append(count)\nprint(len(photos))"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Find the Spider",
            "guide": "거미의 다리 수와 포함 여부를 묻는 단어를 넣어 봐.",
            "code": "photos = [6, 8, 6]\nprint(___ ___ photos)",
            "inputs": [],
            "expected": "True",
            "hints": [
              "거미의 다리는 8개야.",
              "첫 칸은 8, 다음은 in이야."
            ],
            "solution": "photos = [6, 8, 6]\nprint(8 in photos)"
          }
        ],
        "celebrate": "사진 세 장을 모두 되찾았어! 가운데 기록 8 덕분에 거미 사진도 찾았네.",
        "coach": "반복이 끝난 뒤에도 count에는 마지막 값이 남아서 오류 없이 1이 나와요."
      }
    ]
  },
  {
    "id": "unit10",
    "number": 10,
    "title": "Stair Climb Log",
    "titleKo": "계단 오르기 기록",
    "subject": "Sports & Math",
    "concepts": [
      "sum()",
      "max() and min()",
      "round()",
      "average",
      "highest minus lowest"
    ],
    "theme": {
      "main": "#492032",
      "accent": "#ffc695",
      "soft": "#703049"
    },
    "words": {
      "between": [
        "in the space that separates two things",
        "둘 사이에"
      ],
      "camp": [
        "a place to stay and do activities together",
        "캠프"
      ],
      "camper": [
        "a person staying at camp",
        "캠프 참가자"
      ],
      "climb": [
        "to go up something like stairs",
        "오르다"
      ],
      "close": [
        "only a small distance away",
        "가까운"
      ],
      "daily": [
        "done or written each day",
        "매일의"
      ],
      "entry": [
        "a single record in a notebook",
        "기록 한 건"
      ],
      "friday": [
        "the day of the week after Thursday",
        "금요일"
      ],
      "gap": [
        "how far apart two numbers are",
        "두 수의 차이"
      ],
      "log": [
        "a list of things recorded over time",
        "기록장"
      ],
      "matter": [
        "to make a difference",
        "중요하다"
      ],
      "max": [
        "a tool that finds the largest value",
        "최댓값을 찾는 함수"
      ],
      "min": [
        "a tool that finds the smallest value",
        "최솟값을 찾는 함수"
      ],
      "morning": [
        "the early part of the day",
        "아침"
      ],
      "near": [
        "a short distance away",
        "가까운"
      ],
      "path": [
        "a way you can walk from place to place",
        "길, 경로"
      ],
      "pencil": [
        "a tool for writing that you can erase",
        "연필"
      ],
      "stair": [
        "one step in a staircase",
        "계단 한 칸"
      ],
      "subtract": [
        "to take one number away from another",
        "빼다"
      ],
      "sum": [
        "the total you get by adding numbers",
        "합계, 합을 구하는 함수"
      ],
      "flight": [
        "a group of stairs between two flat areas",
        "계단 한 구간"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Follow the Records",
        "goal": "지난 기록을 읽고 순서대로 계산하기",
        "items": [
          {
            "kind": "predict",
            "from": "unit9",
            "code": "steps = [120]\nsteps.append(150)\nprint(steps[1])",
            "inputs": [],
            "expected": "150"
          },
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print(315 // 3)",
            "inputs": [],
            "expected": "105"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "세 구간의 계단 수를 더해 봐. 더하는 줄만 → 한 번 눌러. 합계는 맨 마지막에 한 번만 출력해.",
            "lines": [
              {
                "text": "total = 0",
                "indent": 0
              },
              {
                "text": "for n in [20, 30, 40]:",
                "indent": 0
              },
              {
                "text": "total += n",
                "indent": 1
              },
              {
                "text": "print(total)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "90"
          }
        ],
        "coach": "합계가 0에서 시작해 20, 50, 90으로 바뀌어요. 잠시 뒤 sum이 같은 일을 해요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Stair Climb Log",
        "goal": "계단을 가장 많이 오른 날과 매일 오른 계단 수의 합 구별하기",
        "paragraphs": [
          "At camp, you climb the stairs each morning. On the first day you climb 120 stairs. The next morning you take a longer path. By Friday, can you remember every climb? A daily log helps you remember how many stairs you climb. A notebook and a pencil are all you need.",
          "You look at your first three entries. You climbed 120 steps, then 150, then 180. A friend sees the last number. Is that your total? The biggest number tells you about just one day. To find the total, you need every entry in the log.",
          "Your log says the total is 450 stairs. Can you check your work without adding the same numbers on paper again? Python can add every number in your list for you. You can also use the total to find the average number of stairs you climbed each morning."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to check a stair log with Python",
            "How to build stairs",
            "How to find the shortest path to camp"
          ],
          "answer": 0
        },
        "keySentences": [
          "A daily log helps you remember how many stairs you climb.",
          "The biggest number tells you about just one day.",
          "Python can add every number in your list for you."
        ],
        "numberNotes": [
          {
            "number": "120",
            "note": "첫날 올라간 계단 수"
          },
          {
            "number": "180",
            "note": "첫 사흘 중 하루에 가장 많이 오른 계단 수"
          },
          {
            "number": "450",
            "note": "첫 사흘 동안 올라간 계단 수의 합"
          }
        ],
        "keyReasons": [
          "금요일이 되면 날마다 몇 계단을 올랐는지 헷갈릴 수 있어. 매일 기록하는 이유를 알려 주는 문장이야.",
          "180은 하루 최고 기록이야. 친구가 왜 세 날의 합을 따로 구해야 하는지 설명해 줘.",
          "손으로 더한 결과를 어떻게 확인할지 알려 줘. 그 합으로 평균도 구할 수 있어."
        ],
        "coach": "캠프에서 영감을 얻은 가상 기록이에요. 실제 시설의 계단 수나 예훈이의 기록이 아니에요. 첫날 120, 둘째 날 150, 셋째 날 180의 합은 450이고 평균은 150이에요. 내장 함수는 파이썬 3.12 문서 https://docs.python.org/ko/3.12/library/functions.html 에서 확인할 수 있어요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: A Week at Camp",
        "goal": "계단 기록을 하루, 사흘, 한 주 단위로 비교하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "The first path has 5 flights of stairs. Each flight has 24 stairs. How many stairs are on the path?",
            "answers": [
              "120"
            ],
            "hint": "24의 10배를 구한 뒤 절반으로 나눠 봐."
          },
          {
            "id": "q2",
            "prompt": "You climb 120, 150 and 180 stairs on three mornings. How many stairs do you climb in all?",
            "answers": [
              "450"
            ],
            "hint": "120과 180을 먼저 더하면 계산이 편해."
          },
          {
            "id": "q3",
            "prompt": "Your total for 3 mornings is 450 stairs. What is your average number of stairs per morning?",
            "answers": [
              "150"
            ],
            "hint": "합계 450을 기록한 날의 수로 나눠."
          },
          {
            "id": "q4",
            "prompt": "You climb 450 stairs in the first 3 days and 175 stairs on each of the next 4 days. What is your total for the week?",
            "answers": [
              "1150"
            ],
            "hint": "175를 두 배, 다시 두 배 해 봐. 그다음 첫 사흘의 합을 더해."
          },
          {
            "id": "q5",
            "prompt": "Each of 12 campers climbs 1,150 stairs in a week. How many stairs do they climb together?",
            "answers": [
              "13800"
            ],
            "hint": "10명이 오른 수와 2명이 오른 수를 따로 구해서 더해 봐."
          }
        ],
        "coach": "가상의 계단 코스예요. 4번에서는 한 사람의 기록 일곱 개, 5번에서는 열두 사람의 일주일 기록을 모아요. 모두 같은 코스를 완주했다고 가정했어요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Add the Stair Counts",
        "goal": "sum으로 여러 날의 계단 수 한 번에 더하기",
        "explain": "Use sum to add all the numbers in a list. It does the work of our adding loop.",
        "example": "steps = [120, 150, 180]\nprint(sum(steps))",
        "predicts": [
          {
            "code": "print(sum([20, 30, 40]))",
            "inputs": [],
            "expected": "90"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "합계를 구하려는데 기록 개수가 나왔어. 함수 이름만 바꿔 줘.",
          "code": "steps = [120, 150, 180]\nprint(len(steps))",
          "inputs": [],
          "expected": "450",
          "hints": [
            "len은 기록이 몇 개인지 세어.",
            "len 대신 sum을 써."
          ],
          "solution": "steps = [120, 150, 180]\nprint(sum(steps))"
        },
        "coach": "워밍업의 반복문과 같은 값 90이 나오는지 확인해요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Find the Two Ends",
        "goal": "max와 min으로 가장 큰 기록과 가장 작은 기록 구별하기",
        "explain": "Use max for the largest value and min for the smallest. The order of the list does not matter.",
        "example": "steps = [150, 180, 120]\nprint(max(steps))",
        "predicts": [
          {
            "code": "print(max([120, 180, 150]))",
            "inputs": [],
            "expected": "180"
          },
          {
            "code": "print(min([150, 120, 180]))",
            "inputs": [],
            "expected": "120"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "최고 기록이 두 번 나오면 max는 어떤 숫자를 보여 줄까?",
          "code": "print(max([90, 90, 60]))",
          "inputs": [],
          "expected": "90",
          "hints": [
            "가장 큰 값 하나를 찾아.",
            "90이 두 번 나와도 값은 90이야."
          ],
          "solution": "90"
        },
        "coach": "Unit 7과 9에서 각각 찾은 양 끝값을 한 쌍으로 비교해요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "The Nearest Whole Number",
        "goal": "round로 가장 가까운 정수 찾기",
        "explain": "Use round to find the nearest whole number. For example, 12.8 is closer to 13 than to 12.",
        "example": "print(round(12.8))",
        "block": "(12.8) 의 반올림",
        "predicts": [
          {
            "code": "print(round(24.2))",
            "inputs": [],
            "expected": "24"
          },
          {
            "code": "print(round(24.8))",
            "inputs": [],
            "expected": "25"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "평균이 149.7계단이면 가장 가까운 정수는 얼마일까?",
          "code": "print(round(149.7))",
          "inputs": [],
          "expected": "150",
          "hints": [
            "149와 150까지 거리를 비교해.",
            "150까지는 0.3만 남아."
          ],
          "solution": "150"
        },
        "coach": "정확히 가운데인 수는 피했어요. 파이썬 round는 거리가 같으면 짝수 쪽을 택해요. https://docs.python.org/3.12/library/functions.html#round"
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Average Stair Count",
        "goal": "합계를 기록 수로 나누기 · / 결과의 소수점도 써 줘",
        "explain": "The sum tells you how many stairs you climbed in all. Divide by the number of days to find the average.",
        "example": "steps = [120, 150, 180]\nprint(sum(steps) / len(steps))",
        "block": "[steps] 항목 수",
        "predicts": [
          {
            "code": "steps = [80, 120]\nprint(sum(steps) / len(steps))",
            "inputs": [],
            "expected": "100.0"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "사흘을 기록했어. 2 대신 기록 개수를 세는 식을 넣어 봐.",
          "code": "steps = [120, 150, 180]\nprint(sum(steps) / 2)",
          "inputs": [],
          "expected": "150.0",
          "hints": [
            "steps에 몇 개가 있는지 세는 함수야.",
            "2를 len(steps)로 바꿔."
          ],
          "solution": "steps = [120, 150, 180]\nprint(sum(steps) / len(steps))"
        },
        "coach": "Unit 7처럼 100도 /로 구하면 100.0이에요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "The Gap Between Days",
        "goal": "최고 기록과 최저 기록의 차이 구하기",
        "explain": "The gap is the difference between the largest and smallest records. Subtract the smaller number from the larger one.",
        "example": "steps = [120, 150, 180]\nprint(max(steps) - min(steps))",
        "block": "(180) - (120)",
        "predicts": [
          {
            "code": "steps = [90, 130, 110]\nprint(max(steps) - min(steps))",
            "inputs": [],
            "expected": "40"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "매일 같은 수만큼 올랐어. 기록의 차이는 얼마일까?",
          "code": "steps = [80, 80, 80]\nprint(max(steps) - min(steps))",
          "inputs": [],
          "expected": "0",
          "hints": [
            "최고도 최저도 80이야.",
            "80에서 80을 빼 봐."
          ],
          "solution": "0"
        },
        "coach": "첫날과 마지막 날을 빼면 20이지만 양 끝값의 차이는 40이에요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Two Ways to Add",
        "goal": "반복문과 sum으로 구한 합이 같은지 확인하기",
        "intro": "먼저 total에 하나씩 더해. 다음에는 같은 리스트를 sum에 넣어. 두 방법이 같은 답을 낼까?",
        "code": "steps = [120, 150, 180]\ntotal = 0\nfor n in steps:\n    total += n\nquick = sum(steps)\nprint(total == quick)",
        "inputs": [],
        "expected": "True",
        "trace": [
          {
            "line": 1,
            "vars": {
              "steps": "[120, 150, 180]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "0",
              "n": "120"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "120",
              "n": "120"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "120",
              "n": "150"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "270",
              "n": "150"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "270",
              "n": "180"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "450",
              "n": "180"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "450",
              "n": "180",
              "quick": "450"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "steps": "[120, 150, 180]",
              "total": "450",
              "n": "180",
              "quick": "450"
            },
            "output": "True",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "마지막 날을 빠뜨리고 구한 합도 같을까?",
          "code": "steps = [120, 150, 180]\ntotal = 120 + 150\nprint(total == sum(steps))",
          "inputs": [],
          "expected": "False",
          "hints": [
            "total에는 이틀만 들어 있어.",
            "270과 450은 달라."
          ],
          "solution": "False"
        },
        "coach": "Unit 5의 누적, L3의 sum, Unit 3의 비교를 연결해요. 마지막에는 숫자 대신 비교 결과를 출력해요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "A Short Report",
        "goal": "평균을 구한 뒤 가장 가까운 정수로 나타내기",
        "intro": "네 번의 기록이야. 평균이 소수여도 괜찮아. 마지막 보고서에 적을 때만 정수로 바꿔 봐.",
        "code": "steps = [100, 100, 100, 103]\ntotal = sum(steps)\nmean = total / len(steps)\nreport = round(mean)\nprint(report)",
        "inputs": [],
        "expected": "101",
        "trace": [
          {
            "line": 1,
            "vars": {
              "steps": "[100, 100, 100, 103]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "steps": "[100, 100, 100, 103]",
              "total": "403"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "steps": "[100, 100, 100, 103]",
              "total": "403",
              "mean": "100.75"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "steps": "[100, 100, 100, 103]",
              "total": "403",
              "mean": "100.75",
              "report": "101"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "steps": "[100, 100, 100, 103]",
              "total": "403",
              "mean": "100.75",
              "report": "101"
            },
            "output": "101",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 마지막 날에 101계단을 올랐어. 정수로 나타낸 평균은?",
          "code": "steps = [100, 100, 100, 101]\nprint(round(sum(steps) / len(steps)))",
          "inputs": [],
          "expected": "100",
          "hints": [
            "합은 401이야.",
            "평균은 100.25니까 100에 가까워."
          ],
          "solution": "100"
        },
        "coach": "합계 구하기, 개수로 나누기, 정수로 반올림하기를 연결해요. 실제 합계는 바꾸지 않아요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Camp Report",
        "goal": "글자로 적힌 기록을 숫자로 고치고 새 팀의 평균 보고하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the Total",
            "guide": "실행하면 TypeError가 나. 리스트에서 혼자 다르게 적힌 값을 찾아 고쳐 봐. 합계는 몇 계단일까?",
            "code": "steps = [120, \"150\", 180]\nprint(sum(steps))",
            "inputs": [],
            "expected": "450",
            "hints": [
              "리스트에서 혼자 글자로 적힌 값은 뭘까?",
              "\"150\"을 150으로 고쳐."
            ],
            "solution": "steps = [120, 150, 180]\nprint(sum(steps))"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Report the Average",
            "guide": "새 팀의 평균을 가장 가까운 정수로 보고해 줘. 위에는 합계를 구하는 함수, 아래에는 반올림하는 함수 이름만 써.",
            "code": "steps = [100, 100, 100, 103]\nmean = ___(steps) / len(steps)\nprint(___(mean))",
            "inputs": [],
            "expected": "101",
            "hints": [
              "합을 기록 수로 나눈 다음에 반올림해.",
              "위에는 sum, 아래에는 round를 써."
            ],
            "solution": "steps = [100, 100, 100, 103]\nmean = sum(steps) / len(steps)\nprint(round(mean))"
          }
        ],
        "celebrate": "첫 팀은 사흘 동안 모두 450계단! 새 팀은 하루 평균 100.75계단이라 보고서에 약 101계단이라고 쓸 수 있어.",
        "coach": "a에서는 따옴표 두 개만 없애요. b의 실제 평균은 100.75이고 보고용 숫자는 101이에요."
      }
    ]
  },
  {
    "id": "unit11",
    "number": 11,
    "title": "Pizza Recipe Machine",
    "titleKo": "피자 레시피 기계",
    "subject": "Math & Cooking",
    "concepts": [
      "def and call",
      "one parameter",
      "return",
      "saving a result",
      "reusing a function"
    ],
    "theme": {
      "main": "#522016",
      "accent": "#ffcf73",
      "soft": "#803b25"
    },
    "words": {
      "bag": [
        "a container for things like flour",
        "봉지, 자루"
      ],
      "calculation": [
        "using numbers to work out an answer",
        "계산"
      ],
      "cheese": [
        "a food made from milk that can melt on pizza",
        "치즈"
      ],
      "cook": [
        "a person who makes food",
        "요리하는 사람"
      ],
      "cut": [
        "to divide something into pieces",
        "자르다"
      ],
      "def": [
        "a Python word that starts a new function",
        "함수를 정의할 때 맨 앞에 쓰는 말"
      ],
      "dinner": [
        "the meal you eat in the evening",
        "저녁 식사"
      ],
      "double": [
        "to make an amount twice as big",
        "두 배로 만들다"
      ],
      "flour": [
        "a soft powder used to make bread or pizza",
        "밀가루"
      ],
      "function": [
        "a named group of instructions you can use again",
        "함수, 이름을 붙여 다시 쓰는 명령 묶음"
      ],
      "g": [
        "a short way to write grams",
        "그램을 줄여 쓴 글자, 여기서는 재료의 양을 받는 이름"
      ],
      "gram": [
        "a small unit for measuring how heavy something is",
        "그램, 무게를 나타내는 단위"
      ],
      "group": [
        "people who are together",
        "무리, 함께 있는 사람들"
      ],
      "half": [
        "one of two equal parts",
        "절반"
      ],
      "idea": [
        "a new thought or plan",
        "생각, 아이디어"
      ],
      "ingredient": [
        "one food you use to make a dish",
        "음식에 들어가는 재료"
      ],
      "later": [
        "at a time after this",
        "나중에"
      ],
      "night": [
        "the time when it is dark outside",
        "밤, 저녁"
      ],
      "pass": [
        "to give a number to a function",
        "함수에 값을 건네다"
      ],
      "pizza": [
        "a flat bread often covered with cheese and sauce",
        "피자"
      ],
      "plus": [
        "added to another number",
        "더하기"
      ],
      "recipe": [
        "a set of directions for making food",
        "요리법, 레시피"
      ],
      "result": [
        "the answer you get after doing something",
        "결과, 계산한 값"
      ],
      "return": [
        "to send a value back to where a function was called",
        "함수를 부른 곳으로 값을 돌려주다"
      ],
      "sauce": [
        "a thick liquid that adds flavor to food",
        "소스"
      ],
      "stand": [
        "stands for means that a letter has a meaning",
        "stands for로 쓰여 무언가를 뜻하다"
      ],
      "sure": [
        "make sure means to check that something happens",
        "make sure로 쓰여 꼭 그렇게 되도록 하다"
      ],
      "tomato": [
        "a juicy fruit often used to make pizza sauce",
        "토마토"
      ],
      "walk": [
        "to move on foot",
        "걷다"
      ],
      "weigh": [
        "to have a certain weight",
        "무게가 ~이다"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Pizza Math",
        "goal": "재료의 양 계산하기 · 1.5배는 원래 양에 절반을 더한 양이야. 20 * 1.5는 30.0처럼 .0까지 써 줘.",
        "items": [
          {
            "kind": "predict",
            "from": "unit10",
            "code": "print(sum([400, 160, 80]))",
            "inputs": [],
            "expected": "640"
          },
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print(400 * 1.5)",
            "inputs": [],
            "expected": "600.0"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "치즈와 소스의 무게를 합쳐 봐. 더하는 줄만 → 한 번 눌러. 마지막에 합계만 출력해 줘.",
            "lines": [
              {
                "text": "total = 0",
                "indent": 0
              },
              {
                "text": "for g in [160, 80]:",
                "indent": 0
              },
              {
                "text": "total += g",
                "indent": 1
              },
              {
                "text": "print(total)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "240"
          }
        ],
        "coach": "1.5배는 원래 양에 그 절반을 더한 양이에요. 수로는 600과 600.0이 같지만 출력 모양을 맞추는 예측에서는 .0도 필요해요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Pizza Recipe Machine",
        "goal": "친구가 두 명 더 오면 모든 재료의 양을 어떻게 바꿀지 알아보기",
        "paragraphs": [
          "It is pizza night at camp. You and three friends have a recipe for 4 people. Just as you open the bag of flour, two more friends walk in. Now you need enough pizza for six people. How can you make sure everyone gets the same amount as before?",
          "The recipe uses 400 grams of flour, 160 grams of cheese and 80 grams of tomato sauce. Two more friends need half as much food as the first group of four. For each ingredient, add half of the amount you started with. Will the same rule work for the sauce?",
          "You pick up a pencil. Then you have an idea. What if you could build a little recipe machine? A Python function can use the same rule for different ingredients. Give it the amount of cheese and it sends back the new amount. You can use it again for the sauce."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to cut a pizza into equal pieces",
            "How to change a recipe with a Python function",
            "How to grow tomatoes at camp"
          ],
          "answer": 1
        },
        "keySentences": [
          "Now you need enough pizza for six people.",
          "For each ingredient, add half of the amount you started with.",
          "A Python function can use the same rule for different ingredients."
        ],
        "numberNotes": [
          {
            "number": "4",
            "note": "처음 레시피로 먹을 수 있는 사람 수"
          },
          {
            "number": "400",
            "note": "처음 레시피에 필요한 밀가루의 무게(g)"
          },
          null
        ],
        "keyReasons": [
          "처음에는 네 명이었는데 친구 두 명이 더 왔어. 왜 재료의 양을 바꿔야 하는지 알려 주는 문장이야.",
          "밀가루와 치즈, 소스의 양은 달라도 계산 규칙은 하나야. 어떤 재료든 처음 양의 절반을 더하면 돼.",
          "기계에 치즈의 양을 넣었다가 소스의 양을 넣어도 돼. 같은 함수를 다시 쓸 수 있어서야."
        ],
        "coach": "피자 파티와 재료의 양은 학습용으로 만든 가상 설정이에요. 실제 조리법은 아니에요. 처음 4명에는 예훈이도 포함돼요. 2명은 4명의 절반이라서 각 재료에 원래 양의 절반을 더하면 돼요. 함수 개념 참고 자료는 파이썬 3.12 자습서 https://docs.python.org/3.12/tutorial/controlflow.html#defining-functions 예요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Dinner for Six",
        "goal": "4인분 재료를 6인분으로 바꾸기 · 여기서는 g를 빼고 정수로 써 줘 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "The recipe uses 400 grams of flour, 160 grams of cheese and 80 grams of sauce. How many grams is that in all?",
            "answers": [
              "640"
            ],
            "hint": "160과 80을 먼저 더한 뒤 400을 더해 봐."
          },
          {
            "id": "q2",
            "prompt": "To get 1.5 times an amount, add half of it. For example, 20 plus 10 is 30. You have 400 grams of flour for four people. How many grams do you need for six?",
            "answers": [
              "600"
            ],
            "hint": "400의 절반은 200이야. 원래 양에 그만큼 더해."
          },
          {
            "id": "q3",
            "prompt": "For four people you need 160 grams of cheese. For six people you need 1.5 times as much. How many grams of cheese do you need?",
            "answers": [
              "240"
            ],
            "hint": "160을 반으로 나누면 80이야. 160에 80을 더해 봐."
          },
          {
            "id": "q4",
            "prompt": "The three ingredients weigh 640 grams in all for four people. For six people you need 1.5 times that amount. How many grams is that?",
            "answers": [
              "960"
            ],
            "hint": "640을 600과 40으로 나눠서 각각의 절반을 구해 봐."
          },
          {
            "id": "q5",
            "prompt": "Each team needs 960 grams of ingredients for six people. How many grams do 12 teams need together?",
            "answers": [
              "11520"
            ],
            "hint": "10팀이 9,600g이고 2팀이 1,920g이야. 두 양을 더해 봐."
          }
        ],
        "coach": "1.5배를 처음 만난다면 10개에 5개를 더하는 예부터 말해 보세요. 마지막은 960을 10배와 2배로 나눠서 더해요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Call the Cook",
        "goal": "def로 함수에 이름을 붙이고 ready()로 불러 보기 · 느낌표도 써 줘",
        "explain": "Use def to give a function a name. The lines inside run when you call the function.",
        "example": "def ready():\n    print(\"Ready!\")\nready()",
        "block": "함수 정의하기 → ready",
        "predicts": [
          {
            "code": "def ready():\n    print(\"Ready!\")\nready()",
            "inputs": [],
            "expected": "Ready!"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "맨 아래 줄에는 ready()가 없어. 화면에 보이는 말을 느낌표까지 써 봐.",
          "code": "def ready():\n    print(\"Ready!\")\nprint(\"Go!\")",
          "inputs": [],
          "expected": "Go!",
          "hints": [
            "안쪽 줄은 ready()로 불렀을 때만 실행돼.",
            "왼쪽 끝에서 시작하는 print만 실행돼."
          ],
          "solution": "Go!"
        },
        "coach": "들여쓴 줄이 함수 안이에요. 함수 이름을 붙이는 것과 부르는 것을 나눠 보세요. 엔트리의 함수 정의하기와 만든 함수 블록 사용에 해당해요. https://docs.playentry.org/user/block_function.html"
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Pass a Number",
        "goal": "괄호에 넣은 숫자가 함수 안의 g에 담기는 모습 따라가기",
        "explain": "The name g holds the number you give the function. Here g stands for grams.",
        "example": "def show(g):\n    print(g)\nshow(80)",
        "block": "show (문자/숫자값 1)",
        "predicts": [
          {
            "code": "def show(g):\n    print(g)\nshow(400)",
            "inputs": [],
            "expected": "400"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "소스 80g 대신 치즈 160g을 보여 줘. 마지막 줄의 숫자만 고쳐 봐.",
          "code": "def show(g):\n    print(g)\nshow(80)",
          "inputs": [],
          "expected": "160",
          "hints": [
            "show를 부르는 곳을 찾아봐.",
            "마지막 줄을 show(160)으로 바꿔."
          ],
          "solution": "def show(g):\n    print(g)\nshow(160)"
        },
        "coach": "g처럼 값을 받아 쓰는 이름을 매개변수라고 불러요. 용어를 외울 필요는 없어요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Send a Value Back",
        "goal": "return으로 값을 돌려주고 print로 화면에 보여 주기",
        "explain": "The word return sends a value back without showing it. You can use that value in a calculation.",
        "example": "def give(g):\n    return g\nprint(give(80))",
        "block": "결괏값 형태 (값 블록)",
        "predicts": [
          {
            "code": "def give(g):\n    return g\ngive(400)\nprint(\"Done\")",
            "inputs": [],
            "expected": "Done"
          },
          {
            "code": "def give(g):\n    return g\nprint(give(400) + 100)",
            "inputs": [],
            "expected": "500"
          }
        ],
        "challenge": null,
        "coach": "첫 코드에서는 400이 돌아왔지만 보여 달라는 줄이 없어요. Done만 보인 이유를 물어보세요. 두 번째 코드에서는 돌아온 400에 100을 더할 수 있어요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Keep the Result",
        "goal": "함수에서 돌려받은 값을 x에 담아 두기",
        "explain": "You can keep the result of a function in a variable. Read the value from that variable later.",
        "example": "def give(g):\n    return g\nx = give(80)\nprint(x)",
        "block": "[x] 를 (give (80)) (으)로 정하기",
        "predicts": [
          {
            "code": "def give(g):\n    return g\nx = give(160)\nprint(x)",
            "inputs": [],
            "expected": "160"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "x에 담긴 양에 20g을 더해서 보여 주면?",
          "code": "def give(g):\n    return g\nx = give(80)\nprint(x + 20)",
          "inputs": [],
          "expected": "100",
          "hints": [
            "먼저 x에 담긴 양을 찾아봐.",
            "80에 20을 더해."
          ],
          "solution": "100"
        },
        "coach": "return 줄에서 화면에 숫자가 보이는지, 마지막 print 줄에서 보이는지 구분해 보세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Use the Same Rule Twice",
        "goal": "이번 연습은 두 배야 · 같은 함수를 두 번 불러서 결과 더하기",
        "explain": "A function can do math before it returns a value. Call double twice to double two different amounts.",
        "example": "def double(g):\n    return g * 2\nprint(double(80))",
        "block": "(double (160)) + (double (80))",
        "predicts": [
          {
            "code": "def double(g):\n    return g * 2\nprint(double(160) + double(80))",
            "inputs": [],
            "expected": "480"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "두 배 연습은 여기까지! 이번에는 6인분용 for_six를 불러. 1.5배로 계산한 결과에 .0도 적어 줘.",
          "code": "def for_six(g):\n    return g * 1.5\nprint(for_six(20))",
          "inputs": [],
          "expected": "30.0",
          "hints": [
            "함수 안에서 곱하는 수가 2에서 1.5로 바뀌었어.",
            "20에 절반인 10을 더해. 출력은 30.0이야."
          ],
          "solution": "30.0"
        },
        "coach": "예제는 한 번, 예측은 두 번 호출해요. 320과 160을 각각 종이에 적어도 좋아요. 두 배는 별도 연습이고 6인분 변환은 1.5배예요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Flour for Six",
        "goal": "4인분 밀가루를 6인분으로 바꾸는 함수 따라가기",
        "intro": "for_six는 4인분의 양을 받아 6인분의 양을 돌려줘. flour는 밀가루야. g에는 넣은 숫자를 그대로 써. 20 * 1.5의 결과는 30.0이야. 이번에도 1.5를 곱한 결과는 상자에 .0까지 써 줘.",
        "code": "def for_six(g):\n    return g * 1.5\nflour = for_six(400)\nprint(flour)",
        "inputs": [],
        "expected": "600.0",
        "trace": [
          {
            "line": 1,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "g": "400"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "flour": "600.0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "flour": "600.0"
            },
            "output": "600.0",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "4인분에 200g이 필요한 재료라면? 출력 모양도 맞춰 봐.",
          "code": "def for_six(g):\n    return g * 1.5\nx = for_six(200)\nprint(x)",
          "inputs": [],
          "expected": "300.0",
          "hints": [
            "200의 절반을 더해 봐.",
            "300 뒤에 .0이 붙어."
          ],
          "solution": "300.0"
        },
        "coach": "L4~6에서 익힌 함수 호출과 저장, 곱셈, 출력을 연결해요. 3단계 g는 400이고 4단계 flour는 600.0이에요. 함수가 끝나면 g가 사라져요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Cheese or Sauce?",
        "goal": "같은 함수를 두 번 불러 치즈와 소스의 양 비교하기",
        "intro": "치즈와 소스 중 어느 쪽이 더 무거울까? 치즈 양을 저장하고 소스 양을 계산해 봐. g에는 넣은 숫자를 그대로 써. 20 * 1.5의 결과는 30.0이야. 이번에도 1.5를 곱한 결과는 상자에 .0까지 써 줘.",
        "code": "def for_six(g):\n    return g * 1.5\ncheese = for_six(160)\nsauce = for_six(80)\nprint(cheese > sauce)",
        "inputs": [],
        "expected": "True",
        "trace": [
          {
            "line": 1,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "g": "160"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "cheese": "240.0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "cheese": "240.0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "cheese": "240.0",
              "g": "80"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "cheese": "240.0",
              "sauce": "120.0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "cheese": "240.0",
              "sauce": "120.0"
            },
            "output": "True",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 소스가 치즈보다 무거운지 물어볼게. True 또는 False로 써 줘.",
          "code": "def for_six(g):\n    return g * 1.5\ncheese = for_six(160)\nsauce = for_six(80)\nprint(sauce > cheese)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "비교하는 순서가 바뀌었어.",
            "120.0은 240.0보다 작아."
          ],
          "solution": "False"
        },
        "coach": "L7의 두 번 호출, L6의 변수 저장, Unit 3의 비교를 연결해요. g는 160 → ? → 80으로 보이고 두 번째 호출 중에도 cheese는 240.0으로 남아요. 마지막 True가 어떤 뜻인지 물어보세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Recipe Machine",
        "goal": "한 번만 출력되도록 함수를 고치고 6인분 재료의 총무게 구하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Where Did the Number Go?",
            "guide": "먼저 실행해 봐. 600.0 아래에 왜 None이 보일까? 함수에 return이 없으면 None이라는 값이 돌아와. 계산한 숫자가 x에 담겨서 600.0만 한 번 보이게 함수 안의 한 단어를 고쳐 봐.",
            "code": "def for_six(g):\n    print(g * 1.5)\nx = for_six(400)\nprint(x)",
            "inputs": [],
            "expected": "600.0",
            "hints": [
              "x에 None이 들어갔어. 지금은 계산한 수를 화면에만 보여 줘. L5에서 값을 돌려줄 때 어떤 단어를 썼지?",
              "함수 안의 print만 return으로 바꿔. 괄호는 두고 새 줄은 쓰지 않아도 돼."
            ],
            "solution": "def for_six(g):\n    return(g * 1.5)\nx = for_six(400)\nprint(x)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Pizza for Everyone",
            "guide": "4인분 재료의 합은 640g이야. 두 칸을 채워서 6인분의 무게를 구해 봐.",
            "code": "def for_six(g):\n    ___ g * ___\nprint(for_six(640))",
            "inputs": [],
            "expected": "960.0",
            "hints": [
              "첫 칸은 값을 돌려주는 단어, 둘째 칸은 몇 배인지 알려 주는 수야.",
              "첫 칸에 return, 둘째 칸에 1.5를 넣어."
            ],
            "solution": "def for_six(g):\n    return g * 1.5\nprint(for_six(640))"
          }
        ],
        "celebrate": "여섯 명의 재료 준비 끝! 밀가루 600g, 치즈 240g, 소스 120g을 합하면 960g이야. 한 번 만든 함수를 다른 재료에도 쓸 수 있네!",
        "coach": "함수 안의 print만 return으로 바꾸면 괄호를 남겨도 돼요. print를 남기고 return을 새로 쓰면 같은 숫자가 두 번 보여요. 계산 결과가 x로 돌아왔는지 확인해 주세요."
      }
    ]
  },
  {
    "id": "unit12",
    "number": 12,
    "title": "Planet Weigh-In",
    "titleKo": "행성에서 내 몸무게",
    "subject": "Space & Math",
    "concepts": [
      "two parameters",
      "rounding",
      "calls in a loop",
      "if in a function",
      "max of two results"
    ],
    "theme": {
      "main": "#142554",
      "accent": "#93ecff",
      "soft": "#2b467a"
    },
    "words": {
      "book": [
        "a set of pages you can read",
        "책"
      ],
      "button": [
        "a small part you push to make something happen",
        "버튼"
      ],
      "cargo": [
        "things carried on a trip",
        "운반하는 짐"
      ],
      "gravity": [
        "a pull that brings things toward a planet",
        "중력"
      ],
      "harder": [
        "with more force",
        "더 세게"
      ],
      "jupiter": [
        "the largest planet in our solar system",
        "목성"
      ],
      "mars": [
        "the red planet near Earth",
        "화성"
      ],
      "mass": [
        "how much matter is in something",
        "질량"
      ],
      "museum": [
        "a place to see and learn about interesting things",
        "박물관"
      ],
      "pack": [
        "a bag for carrying things",
        "가방, 짐"
      ],
      "planet": [
        "a world that goes around a star",
        "행성"
      ],
      "press": [
        "to push down",
        "누르다"
      ],
      "pull": [
        "to draw something closer",
        "당기다, 당기는 힘"
      ],
      "repair": [
        "to fix something broken",
        "수리하다"
      ],
      "room": [
        "a space inside a building",
        "방, 전시실"
      ],
      "solid": [
        "firm like rock",
        "단단한"
      ],
      "some": [
        "a few or a part of a group",
        "몇몇의, 일부"
      ],
      "special": [
        "different from the usual kind",
        "특별한"
      ],
      "trip": [
        "a journey to a place",
        "여행"
      ],
      "weight": [
        "how strongly gravity pulls on something",
        "무게"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Planet Weigh-In",
        "goal": "반올림과 최댓값을 떠올리고 함수를 다시 불러 보기",
        "items": [
          {
            "kind": "predict",
            "from": "unit10",
            "code": "print(round(15.2))",
            "inputs": [],
            "expected": "15"
          },
          {
            "kind": "predict",
            "from": "unit7",
            "code": "print(max([38, 100, 253]))",
            "inputs": [],
            "expected": "253"
          },
          {
            "kind": "order",
            "from": "unit11",
            "prompt": "수를 두 배로 만드는 함수를 정의하고 20을 넣어 봐. return만 한 번 들여써.",
            "lines": [
              {
                "text": "def twice(x):",
                "indent": 0
              },
              {
                "text": "return x * 2",
                "indent": 1
              },
              {
                "text": "print(twice(20))",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "40"
          }
        ],
        "coach": "round에 자릿수를 따로 주지 않으면 정수가 나와요. 마지막 문제에서는 함수 안으로 들어가는 한 줄을 찾아보세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: A Scale in Space",
        "goal": "같은 사람인데 행성마다 가상 저울의 눈금이 달라지는 이유 찾기",
        "paragraphs": [
          "At a space museum, you step on a special scale. The screen shows 100 for Earth. You press a button marked Mars. The number drops, but you are still in the same room. The scale shows how much you would weigh on another planet. What is the scale trying to show you?",
          "Your mass stays the same when you travel. Your weight changes because gravity pulls harder on some planets than on others. On Mars, the pull of gravity is about 0.38 times as strong as on Earth. Think of a bag of books. Would it feel easier to lift on Mars?",
          "Now try Jupiter. The museum uses a multiplier of 2.53 for this giant planet. There is no solid ground to stand on there. A computer can work out the reading without a trip to Jupiter. Give the computer your Earth reading and the multiplier for a planet. What number will it show?"
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to pack a bag for school",
            "How to build a rocket",
            "How gravity changes a scale reading"
          ],
          "answer": 2
        },
        "keySentences": [
          "The scale shows how much you would weigh on another planet.",
          "Your weight changes because gravity pulls harder on some planets than on others.",
          "A computer can work out the reading without a trip to Jupiter."
        ],
        "numberNotes": [
          {
            "number": "100",
            "note": "박물관의 가상 저울에서 정한 지구 눈금"
          },
          {
            "number": "0.38",
            "note": "지구의 중력을 1로 놓았을 때 화성의 중력 근삿값"
          },
          {
            "number": "2.53",
            "note": "가상 저울에서 쓰는 목성의 중력 배수"
          }
        ],
        "keyReasons": [
          "버튼을 누르자 숫자가 변한 까닭이야. 다른 행성에서의 무게를 보여 주는 장치거든.",
          "책은 그대로인데 들기 쉬워지는 이유를 설명해. 잡아당기는 힘이 달라져.",
          "직접 갈 수 없어도 지구 눈금과 배수를 넣으면 계산할 수 있어. 이 두 수가 함수에 들어갈 거야."
        ],
        "coach": "NASA 기술자료 Appendix E의 지구 대비 중력 근삿값으로 화성 0.38, 목성 2.53을 썼어요. https://ntrs.nasa.gov/api/citations/19890008233/downloads/19890008233.pdf#page=67 목성에는 착륙할 단단한 표면이 없어요. https://science.nasa.gov/jupiter/jupiter-facts/ 박물관과 지구 눈금 100은 가상 설정이고 kg 단위의 질량을 뜻하지 않아요. 같은 사람의 질량은 그대로이고 중력에 따른 무게가 달라져요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Cargo in Space",
        "goal": "가상 저울로 상자 한 개와 여러 개의 무게 비교하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "A box reads 100 on Earth. Multiply by 0.38 for Mars. What is the new reading?",
            "answers": [
              "38"
            ],
            "hint": "100을 곱하면 소수점을 오른쪽으로 두 칸 옮겨."
          },
          {
            "id": "q2",
            "prompt": "A box reads 100 on Earth. Multiply by 2.53 for Jupiter. What is the new reading?",
            "answers": [
              "253"
            ],
            "hint": "2.53을 100배 해 봐."
          },
          {
            "id": "q3",
            "prompt": "The same box reads 253 for Jupiter and 38 for Mars. What is the difference?",
            "answers": [
              "215"
            ],
            "hint": "253에서 40을 뺀 뒤 2를 더해."
          },
          {
            "id": "q4",
            "prompt": "Each box reads 38 on Mars. What is the total for 24 boxes?",
            "answers": [
              "912"
            ],
            "hint": "20개와 4개를 따로 구해서 더해."
          },
          {
            "id": "q5",
            "prompt": "On Jupiter the scale would read 253 per box. On Mars the total for 24 boxes is 912. How much greater is the total for 24 boxes on Jupiter?",
            "answers": [
              "5160"
            ],
            "hint": "253 × 24에서 912를 빼. 253을 250과 3으로 나눠도 좋아."
          }
        ],
        "coach": "소수점 이동을 먼저 설명하기보다 0.38이 100개라면 몇이 되는지 생각하게 해 보세요. 마지막 답은 24개씩 두 곳의 차이예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Two Numbers In",
        "goal": "지구 눈금 w와 배수 factor를 순서대로 넣기 · 50 * 0.38은 19.0처럼 .0도 써 줘",
        "explain": "A function can take two numbers. Put the Earth reading first and the multiplier second.",
        "example": "def pull(w, factor):\n    return w * factor\nprint(pull(50, 0.38))",
        "block": "pull (문자/숫자값 1) (문자/숫자값 2)",
        "predicts": [
          {
            "code": "def pull(w, factor):\n    return w * factor\nprint(pull(100, 0.38))",
            "inputs": [],
            "expected": "38.0"
          }
        ],
        "challenge": null,
        "coach": "쉼표 양쪽 숫자를 차례로 두 상자에 연결해 보세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "A Whole Number",
        "goal": "소수 곱셈 뒤에 round로 가까운 정수 구하기",
        "explain": "Multiply first. Then use round to find the nearest whole number.",
        "example": "print(round(15.2))",
        "block": "(15.2) 의 반올림",
        "predicts": [
          {
            "code": "print(round(40 * 0.38))",
            "inputs": [],
            "expected": "15"
          }
        ],
        "challenge": null,
        "coach": "15.2는 15에 더 가까워요. 답에는 .0이 없어요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "One Box at a Time",
        "goal": "리스트에서 꺼낸 값을 하나씩 함수에 전달하기 · 예측은 .0까지",
        "explain": "The loop gives the function one reading at a time. Each call uses the same multiplier.",
        "example": "def pull(w, factor):\n    return w * factor\nfor w in [50, 100]:\n    print(pull(w, 0.38))",
        "predicts": [
          {
            "code": "def pull(w, factor):\n    return w * factor\nfor w in [50]:\n    print(pull(w, 0.38))",
            "inputs": [],
            "expected": "19.0"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "지구 눈금 50과 100을 차례로 넣어 봐. 다음에는 50을 150으로 바꾸면 어느 줄이 달라질까?",
          "code": "def pull(w, factor):\n    return w * factor\nfor w in [50, 100]:\n    print(pull(w, 0.38))",
          "inputs": [],
          "expected": "",
          "hints": [
            "for 다음 리스트에서 첫 수만 바꿔.",
            "두 번째 수는 그대로라 둘째 줄도 같아."
          ],
          "solution": "첫 줄만 19.0에서 57.0으로 바뀌어."
        },
        "coach": "예제는 두 줄이 출력돼요. 예측에서는 한 상자만 골라 함수에 넣어요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "A Test Inside",
        "goal": "함수 안의 조건이 맞으면 어떤 말이 나올지 확인하기",
        "explain": "An if inside a function checks the number you send in. Here it prints High for a number above 100.",
        "example": "def label(w):\n    if w > 100:\n        print(\"High\")\nlabel(120)",
        "block": "만일 <(w) > (100)> 이라면",
        "predicts": [
          {
            "code": "def label(w):\n    if w > 100:\n        print(\"High\")\nlabel(253)",
            "inputs": [],
            "expected": "High"
          }
        ],
        "challenge": null,
        "coach": "print가 두 단계 들어간 이유를 확인해요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Which Pull Is Stronger?",
        "goal": "두 함수 결과 중 큰 값 고르기 · 지구 배수 1.0도 소수야. .0까지 써 줘",
        "explain": "The function gives you a reading for each planet. Use max to keep the larger reading.",
        "example": "print(max(19.0, 50.0))",
        "predicts": [
          {
            "code": "def pull(w, factor):\n    return w * factor\nprint(max(pull(100, 0.38), pull(100, 1.0)))",
            "inputs": [],
            "expected": "100.0"
          }
        ],
        "challenge": null,
        "coach": "곱셈 결과 두 개를 먼저 구한 뒤 비교해요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Keep the Highest Reading",
        "goal": "화성과 지구의 눈금 중 큰 값 남기기",
        "intro": "rate는 화성 0.38, 지구 1.0 순서야. high에는 더 큰 눈금이 남아. 두 곱셈 결과 모두 상자에 .0까지 써 줘.",
        "code": "def pull(w, factor):\n    return w * factor\nhigh = 0\nfor rate in [0.38, 1.0]:\n    high = max(high, pull(100, rate))\nprint(high)",
        "inputs": [],
        "expected": "100.0",
        "trace": [
          {
            "line": 1,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "high": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "high": "0",
              "rate": "0.38"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "high": "0",
              "rate": "0.38"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "high": "0",
              "rate": "0.38",
              "w": "100",
              "factor": "0.38"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "high": "38.0",
              "rate": "0.38"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "high": "38.0",
              "rate": "1.0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "high": "38.0",
              "rate": "1.0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "high": "38.0",
              "rate": "1.0",
              "w": "100",
              "factor": "1.0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "high": "100.0",
              "rate": "1.0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "high": "100.0",
              "rate": "1.0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "high": "100.0",
              "rate": "1.0"
            },
            "output": "100.0",
            "ask": false
          }
        ],
        "challenge": null,
        "coach": "함수 안의 w와 factor는 돌아오면 비지만 high는 남아요. 첫 결과 38.0과 다음 결과 100.0을 비교해요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Check Jupiter",
        "goal": "목성 눈금을 반올림한 뒤 지구 눈금과 비교하기",
        "intro": "먼저 pull이 계산하고 round가 정수로 바꿔. 40 × 2.53은 101.2에 아주 가까워. value에는 반올림한 정수만 써 줘.",
        "code": "def pull(w, factor):\n    return w * factor\nvalue = round(pull(40, 2.53))\nprint(value > 40)",
        "inputs": [],
        "expected": "True",
        "trace": [
          {
            "line": 1,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "w": "40",
              "factor": "2.53"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "value": "101"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "value": "101"
            },
            "output": "True",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "지구에서 100인 상자를 목성으로 바꿔서 정수로 표시하면?",
          "code": "def pull(w, factor):\n    return w * factor\nprint(round(pull(100, 2.53)))",
          "inputs": [],
          "expected": "253",
          "hints": [
            "지구 눈금을 2.53배 해.",
            "100배 한 2.53은 253이야."
          ],
          "solution": "253"
        },
        "coach": "곱셈을 바로 round로 감싸 긴 소수 표기가 나오지 않아요. 출력 True는 지구보다 눈금이 크다는 뜻이에요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Repair the Scale",
        "goal": "빠진 배수를 찾고 목성 눈금을 정수로 표시하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the Mars Reading",
            "guide": "화성 버튼이 멈췄어. 실행한 뒤 마지막 줄에서 빠진 값을 채워 봐. 화성 배수는 0.38이야.",
            "code": "def pull(w, factor):\n    return w * factor\nprint(pull(100))",
            "inputs": [],
            "expected": "38.0",
            "hints": [
              "함수는 두 값을 기다려.",
              "pull(100)을 pull(100, 0.38)로 바꿔."
            ],
            "solution": "def pull(w, factor):\n    return w * factor\nprint(pull(100, 0.38))"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Try Jupiter",
            "guide": "지구 눈금 40을 목성 배수 2.53으로 계산하고 정수로 나타내 봐.",
            "code": "def pull(w, factor):\n    return w * factor\nprint(___(pull(40, ___)))",
            "inputs": [],
            "expected": "101",
            "hints": [
              "바깥 함수는 반올림을 맡아.",
              "첫 칸은 round, 둘째는 2.53이야."
            ],
            "solution": "def pull(w, factor):\n    return w * factor\nprint(round(pull(40, 2.53)))"
          }
        ],
        "celebrate": "저울 수리 완료! 지구에서 40인 상자의 목성 눈금은 약 101이야. 상자 속 물건은 그대로야.",
        "coach": "함수 정의와 호출에 들어가는 값의 개수를 비교해요."
      }
    ]
  },
  {
    "id": "unit13",
    "number": 13,
    "title": "Times Table Secrets",
    "titleKo": "곱셈표의 비밀",
    "subject": "Number Patterns",
    "concepts": [
      "nested loops",
      "outer and inner loops",
      "counting cells",
      "diagonal cells",
      "adding products"
    ],
    "theme": {
      "main": "#352354",
      "accent": "#f6c1ff",
      "soft": "#573978"
    },
    "words": {
      "any": [
        "whichever one you choose",
        "어떤 것이든"
      ],
      "blue": [
        "the color of a clear sky",
        "파란색"
      ],
      "cell": [
        "one box in a table",
        "표의 한 칸"
      ],
      "color": [
        "to fill a space with a color",
        "색칠하다"
      ],
      "column": [
        "a line of boxes from top to bottom",
        "열, 세로줄"
      ],
      "corner": [
        "a place where two sides meet",
        "모서리"
      ],
      "diagonal": [
        "a line from one corner to the opposite corner",
        "대각선"
      ],
      "hidden": [
        "out of sight",
        "숨겨진"
      ],
      "job": [
        "a task to do",
        "할 일"
      ],
      "lost": [
        "missing or gone",
        "사라진"
      ],
      "product": [
        "the answer when you multiply",
        "곱"
      ],
      "puzzle": [
        "a problem that is fun to solve",
        "수수께끼"
      ],
      "right": [
        "the side opposite the left",
        "오른쪽"
      ],
      "table": [
        "numbers arranged in rows and columns",
        "표"
      ],
      "wood": [
        "hard material from a tree",
        "나무, 목재"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Times Table Secrets",
        "goal": "제곱과 합계를 다시 만나고 반복문 순서 맞추기",
        "items": [
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print(4 ** 2)",
            "inputs": [],
            "expected": "16"
          },
          {
            "kind": "predict",
            "from": "unit10",
            "code": "print(sum([1, 4, 9]))",
            "inputs": [],
            "expected": "14"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "1과 2를 차례로 더한 뒤 한 번만 출력해. 더하는 줄만 한 번 들여써.",
            "lines": [
              {
                "text": "total = 0",
                "indent": 0
              },
              {
                "text": "for i in [1, 2]:",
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
            "expected": "3"
          }
        ],
        "coach": "4 ** 2와 4 * 4가 같은지 연결해 보세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: A Secret in the Table",
        "goal": "행(row)은 가로줄, 열(column)은 세로줄이야. 두 번호가 같은 칸의 규칙을 찾아봐.",
        "paragraphs": [
          "Your friend has a puzzle for you. She draws a times table with 12 rows and just as many columns. Then she covers the numbers inside. You can find any hidden number by multiplying its row number by its column number. She points to a corner. Can you tell what number is hiding there?",
          "Start at the top left and move one place down and one place to the right each time. This path is called a diagonal. On this diagonal the row and column numbers are equal. The first few numbers on your path are 1, 4, 9 and 16. What comes next?",
          "Now your friend wants a much bigger table. Do you have to fill every cell to find the diagonal? You can find each number on the diagonal by multiplying a number by itself. A computer can use one number for both jobs. Try it on a small table first and check your answer."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to find a pattern in a times table",
            "How to build a table from wood",
            "How to draw a map"
          ],
          "answer": 0
        },
        "keySentences": [
          "You can find any hidden number by multiplying its row number by its column number.",
          "On this diagonal the row and column numbers are equal.",
          "You can find each number on the diagonal by multiplying a number by itself."
        ],
        "numberNotes": [
          {
            "number": "12",
            "note": "곱셈표의 가로줄 수"
          },
          {
            "number": "16",
            "note": "네 번째 대각선 칸의 값"
          },
          null
        ],
        "keyReasons": [
          "가려진 칸을 알아내는 방법이야. 행과 열의 번호만 알면 곱을 구할 수 있어.",
          "두 번호가 같아서 4번째 칸에는 4와 4를 곱한 수가 나와.",
          "모든 칸을 채우지 않고도 대각선만 구할 수 있는 지름길을 설명해."
        ],
        "coach": "표의 칸 수와 곱은 자연수 곱셈으로 만든 가상 퍼즐이에요. 번호를 적은 머리칸은 세지 않아요. 여기서 row는 가로줄인 행, column은 세로줄인 열이에요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Count the Cells",
        "goal": "번호를 적는 머리칸은 빼고 곱셈표 안의 칸만 세기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "A table has 12 rows with 12 cells in each. How many cells are in the table?",
            "answers": [
              "144"
            ],
            "hint": "한 줄에 12칸이 12줄이야."
          },
          {
            "id": "q2",
            "prompt": "There are 144 cells. You color the 12 cells on the diagonal. How many are left without color?",
            "answers": [
              "132"
            ],
            "hint": "전체에서 칠한 칸만 빼 봐."
          },
          {
            "id": "q3",
            "prompt": "In a bigger table, the diagonal cell at row 25 is in column 25. What is its value?",
            "answers": [
              "625"
            ],
            "hint": "25 × 100을 4로 나눠도 돼."
          },
          {
            "id": "q4",
            "prompt": "The last two cells on a diagonal show 24 times 24 and 25 times 25. What is the difference?",
            "answers": [
              "49"
            ],
            "hint": "24 × 24는 576, 25 × 25는 625야. 큰 수에서 작은 수를 빼."
          },
          {
            "id": "q5",
            "prompt": "Each of 30 tables has 144 cells. In each table 12 cells are blue. How many cells are not blue in all?",
            "answers": [
              "3960"
            ],
            "hint": "한 표에서 144 − 12를 먼저 구해. 그 수가 30묶음이야."
          }
        ],
        "coach": "왼쪽 위에서 오른쪽 아래로 내려가는 대각선 하나만 봐요. 25번째까지 있는 큰 표도 상상해요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "A Loop Inside a Loop",
        "goal": "안쪽 j가 끝까지 돈 뒤 바깥 i가 바뀌는 순서 보기",
        "explain": "A loop can have another loop inside it. The inside loop starts again each time the outside loop takes a new value.",
        "example": "for i in [1, 2]:\n    for j in [1, 2]:\n        print(j)",
        "block": "(2) 번 반복하기 안에 (2) 번 반복하기",
        "predicts": [
          {
            "code": "for i in [1, 2]:\n    for j in [1, 2]:\n        last = j\nprint(last)",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "실행해서 출력 순서를 확인해 봐. 한 줄씩 손으로 입력할 필요는 없어.",
          "code": "for i in [1, 2]:\n    for j in [1, 2]:\n        print(j)",
          "inputs": [],
          "expected": "",
          "hints": [
            "반복문 안의 print는 여러 번 실행돼.",
            "첫 줄부터 차례로 읽어 봐."
          ],
          "solution": "1\n2\n1\n2"
        },
        "coach": "손가락 두 개를 써서 i를 고정한 채 j만 옮겨 보세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Two Different Jobs",
        "goal": "i는 행, j는 열 · 마지막 두 번호 사이에 공백 한 칸을 넣어 줘",
        "explain": "The outside loop picks a row. The inside loop moves across the columns.",
        "example": "for i in [1, 2]:\n    for j in [3, 4]:\n        cell = i * j\nprint(cell)",
        "predicts": [
          {
            "code": "for i in [1, 2]:\n    for j in [3, 4]:\n        cell = i * j\nprint(i, j)",
            "inputs": [],
            "expected": "2 4"
          }
        ],
        "challenge": null,
        "coach": "행은 1과 2, 열은 3과 4예요. cell이 아니라 i와 j를 출력하는 줄에 주목해요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Count Every Cell",
        "goal": "한 칸에 1씩 세기 · 예측에서는 첫 행 두 칸을 이미 셌어",
        "explain": "Add one each time you visit a cell. The number in the cell does not change how you count it.",
        "example": "count = 0\nfor i in [1, 2]:\n    for j in [1, 2]:\n        count += 1",
        "block": "[count] 에 (1) 만큼 더하기",
        "predicts": [
          {
            "code": "count = 2\nfor j in [1, 2]:\n    count += 1\nprint(count)",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": null,
        "coach": "두 번째 행에서 두 번을 더해 4예요. 예제에는 출력 줄이 없어요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "On the Diagonal",
        "goal": "행 번호와 열 번호가 같을 때만 곱 출력하기",
        "explain": "Check whether the two numbers are equal. Only cells on the diagonal pass this test.",
        "example": "for i in [1, 2]:\n    for j in [1, 2]:\n        if i == j:\n            print(i * j)",
        "block": "(i) = (j)",
        "predicts": [
          {
            "code": "i = 2\nfor j in [1, 2]:\n    if i == j:\n        print(i * j)",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "실행해서 출력 순서를 확인해 봐. 한 줄씩 손으로 입력할 필요는 없어.",
          "code": "for i in [1, 2]:\n    for j in [1, 2]:\n        if i == j:\n            print(i * j)",
          "inputs": [],
          "expected": "",
          "hints": [
            "반복문 안의 print는 여러 번 실행돼.",
            "첫 줄부터 차례로 읽어 봐."
          ],
          "solution": "1\n4"
        },
        "coach": "예측은 2행에서 2열만 선택해요. 예제 전체는 선택 도전에서 실행해요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Add the Products",
        "goal": "칸의 값을 더하기 · 첫 행의 합 3에서 시작해 둘째 행을 더해 봐",
        "explain": "Multiply the row number by the column number. Add that product to the total.",
        "example": "total = 0\nfor i in [1, 2]:\n    for j in [1, 2]:\n        total += i * j",
        "block": "[total] 에 ((i) × (j)) 만큼 더하기",
        "predicts": [
          {
            "code": "total = 3\nfor j in [1, 2]:\n    total += 2 * j\nprint(total)",
            "inputs": [],
            "expected": "9"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "첫 행에서 구한 합계만 다시 확인해 봐.",
          "code": "total = 0\nfor j in [1, 2]:\n    total += 1 * j\nprint(total)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "1 × 1과 1 × 2를 더해.",
            "1에 2를 더하면 3이야."
          ],
          "solution": "3"
        },
        "coach": "앞에서는 칸마다 1을 더했고 지금은 2와 4를 더해요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Fill the Table",
        "goal": "2행 2열의 표를 순서대로 채우기",
        "intro": "i는 가로줄 번호, j는 세로줄 번호야. j를 다 쓰면 다음 가로줄로 내려가. 안쪽 for를 한 번 더 확인하는 순간에는 숫자가 그대로야.",
        "code": "for i in [1, 2]:\n    for j in [1, 2]:\n        print(i * j)",
        "inputs": [],
        "expected": "1\n2\n2\n4",
        "trace": [
          {
            "line": 1,
            "vars": {
              "i": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "1",
              "j": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "i": "1",
              "j": "1"
            },
            "output": "1",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "1",
              "j": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "i": "1",
              "j": "2"
            },
            "output": "2",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "1",
              "j": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "2",
              "j": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "i": "2",
              "j": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "i": "2",
              "j": "1"
            },
            "output": "2",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "2",
              "j": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "i": "2",
              "j": "2"
            },
            "output": "4",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "2",
              "j": "2"
            },
            "output": "",
            "ask": false
          }
        ],
        "challenge": null,
        "coach": "L3의 중첩 반복과 L4의 행·열, 곱셈을 연결해요. 두 번의 안쪽 종료 확인은 남기고 바깥쪽 종료 확인만 생략했어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "A Shortcut for Squares",
        "goal": "같은 번호끼리 곱해서 대각선만 구하기",
        "intro": "대각선에서는 j와 i가 같아. 그러니 i 하나로 두 자리를 채울 수 있어. 앞에서 구한 1과 4 다음에는 어떤 수가 올까?",
        "code": "for i in [1, 2, 3]:\n    square = i * i\n    print(square)",
        "inputs": [],
        "expected": "1\n4\n9",
        "trace": [
          {
            "line": 1,
            "vars": {
              "i": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "1",
              "square": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "i": "1",
              "square": "1"
            },
            "output": "1",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "2",
              "square": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "2",
              "square": "4"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "i": "2",
              "square": "4"
            },
            "output": "4",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "3",
              "square": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "3",
              "square": "9"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "i": "3",
              "square": "9"
            },
            "output": "9",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "3",
              "square": "9"
            },
            "output": "",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "대각선의 5번째 칸은 얼마일까?",
          "code": "i = 5\nprint(i * i)",
          "inputs": [],
          "expected": "25",
          "hints": [
            "두 번호가 같아.",
            "5 × 5를 계산해."
          ],
          "solution": "25"
        },
        "coach": "두 번의 반복으로 모든 칸을 확인하는 방법과 비교해요. 대각선은 한 번의 반복으로 바로 구해요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Lost Cells",
        "goal": "빠진 두 칸을 되찾고 대각선 규칙 완성하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Show All Four Cells",
            "guide": "표에는 네 칸이 있는데 두 줄만 나와. 실행해 보고 print 줄의 위치만 고쳐 봐.",
            "code": "for i in [1, 2]:\n    for j in [1, 2]:\n        cell = i * j\n    print(cell)",
            "inputs": [],
            "expected": "1\n2\n2\n4",
            "hints": [
              "칸을 계산할 때마다 보여 줘야 해.",
              "print 줄 앞에 공백 네 칸을 더 넣어서 cell 줄에 맞춰."
            ],
            "solution": "for i in [1, 2]:\n    for j in [1, 2]:\n        cell = i * j\n        print(cell)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Print the Diagonal",
            "guide": "밑줄에 변수 이름 하나를 넣어서 1, 4, 9가 한 줄씩 나오게 해 봐.",
            "code": "for i in [1, 2, 3]:\n    print(i * ___)",
            "inputs": [],
            "expected": "1\n4\n9",
            "hints": [
              "가로와 세로의 번호가 같아.",
              "빈칸에 i를 써."
            ],
            "solution": "for i in [1, 2, 3]:\n    print(i * i)"
          }
        ],
        "celebrate": "네 칸을 모두 찾았어! 대각선만 필요할 때는 같은 번호를 두 번 곱하면 돼.",
        "coach": "수정 전에는 각 행의 마지막 곱만 보여요. print가 실행되는 횟수의 차이를 살펴봐요."
      }
    ]
  },
  {
    "id": "unit14",
    "number": 14,
    "title": "Tennis Serve Streak",
    "titleKo": "테니스 서브 연속 성공",
    "subject": "Sports & Data",
    "concepts": [
      "boolean lists",
      "if ok",
      "best streak",
      "next_run()",
      "comparing players"
    ],
    "theme": {
      "main": "#123c47",
      "accent": "#f3f37a",
      "soft": "#225d66"
    },
    "words": {
      "away": [
        "off or at a distance",
        "떨어져, 멀리"
      ],
      "ball": [
        "a round object used in a game",
        "공"
      ],
      "better": [
        "more helpful or more successful",
        "더 나은"
      ],
      "challenge": [
        "a task that tests your skill",
        "도전"
      ],
      "current": [
        "happening right now",
        "지금의"
      ],
      "finish": [
        "to reach the end",
        "끝내다"
      ],
      "had": [
        "a past form of have",
        "가지고 있었다"
      ],
      "o": [
        "a mark for a good serve in this game",
        "여기서는 성공 표시"
      ],
      "ok": [
        "a name that tells if the serve was good",
        "서브 성공 여부를 담는 이름"
      ],
      "once": [
        "one time",
        "한 번"
      ],
      "practice": [
        "training to get better",
        "연습"
      ],
      "scoreboard": [
        "a board that shows the score",
        "점수판"
      ],
      "serve": [
        "a hit that starts a tennis point",
        "서브"
      ],
      "should": [
        "would be a good idea to",
        "~하는 게 좋다"
      ],
      "since": [
        "from that time until now",
        "~한 뒤로"
      ],
      "streak": [
        "successes in a row without a miss",
        "연속 성공 기록"
      ],
      "tennis": [
        "a game of hitting a ball over a net",
        "테니스"
      ],
      "went": [
        "a past form of go",
        "갔다"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Tennis Serve Streak",
        "goal": "가장 큰 수와 참·거짓, 1씩 더하기 복습하기",
        "items": [
          {
            "kind": "predict",
            "from": "unit10",
            "code": "print(max([2, 0, 3]))",
            "inputs": [],
            "expected": "3"
          },
          {
            "kind": "predict",
            "from": "unit3",
            "code": "print(3 > 4)",
            "inputs": [],
            "expected": "False"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "현재 기록은 1이야. 1을 더한 뒤 보여 줘. 세 줄 다 왼쪽에 맞춰.",
            "lines": [
              {
                "text": "run = 1",
                "indent": 0
              },
              {
                "text": "run += 1",
                "indent": 0
              },
              {
                "text": "print(run)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "2"
          }
        ],
        "coach": "True와 False는 대문자로 시작해요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Tennis Challenge",
        "goal": "성공한 횟수가 같아도 연속 기록이 달라지는 이유 찾기",
        "paragraphs": [
          "Two tennis players take turns at practice. Each player tries 5 serves. You make a mark for each serve that goes in. When you finish, both players have four marks. Counting all the good serves does not tell you who had the longest streak. Who had the longest run of good serves without a miss?",
          "The first player makes two good serves, misses once, and makes two more. The second player starts with 3 good serves before a miss. A miss ends the current streak. The next good serve starts a new streak, even if the last one was very long.",
          "Imagine a scoreboard with two boxes. One shows how many good serves you have made since your last miss. The other shows your best streak so far. A miss can end your streak without taking away your best record. Which box should change when you miss your next serve?"
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to make a tennis ball",
            "How to find the longest streak of good serves",
            "How to plan a trip"
          ],
          "answer": 1
        },
        "keySentences": [
          "Counting all the good serves does not tell you who had the longest streak.",
          "A miss ends the current streak.",
          "A miss can end your streak without taking away your best record."
        ],
        "numberNotes": [
          {
            "number": "5",
            "note": "한 선수가 시도한 서브 수"
          },
          {
            "number": "3",
            "note": "두 번째 선수가 처음에 연속으로 성공한 횟수"
          },
          null
        ],
        "keyReasons": [
          "성공 횟수는 같아도 누가 더 길게 연속 성공했는지 아직 몰라. 순서가 필요해.",
          "실패한 지점에서 기록을 끊어야 앞뒤의 성공을 한 묶음으로 세지 않아.",
          "지금 기록은 끊겨도 이미 세운 최고 기록은 남아. 상자가 두 개 필요한 이유야."
        ],
        "coach": "가상 서브 연습이에요. O는 성공, X는 실패예요. A의 기록은 OOXOO, B는 OOOXO예요. 실제 경기의 득점 규칙은 다루지 않아요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Read the Serve Log",
        "goal": "O는 성공, X는 실패 · X에서 끊어서 가장 긴 O 묶음 찾기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "At practice, 24 teams try 25 serves each. How many serves do they try in all?",
            "answers": [
              "600"
            ],
            "hint": "4팀씩 묶으면 100번이야."
          },
          {
            "id": "q2",
            "prompt": "Out of 600 serves, 145 miss. How many go in?",
            "answers": [
              "455"
            ],
            "hint": "150을 먼저 빼고 5를 더해도 돼."
          },
          {
            "id": "q3",
            "prompt": "Player A has this record. O O X O O. How many good serves are in the longest streak?",
            "answers": [
              "2"
            ],
            "hint": "X 앞과 뒤를 따로 세어 봐."
          },
          {
            "id": "q4",
            "prompt": "Player B has this record. O O O X O. How many good serves are in the longest streak?",
            "answers": [
              "3"
            ],
            "hint": "X 앞쪽과 뒤쪽 중 긴 쪽을 골라."
          },
          {
            "id": "q5",
            "prompt": "Four teams have best streaks of 12, 9, 15 and 11. What is the difference between the longest and shortest?",
            "answers": [
              "6"
            ],
            "hint": "가장 큰 15에서 가장 작은 9를 빼."
          }
        ],
        "coach": "3번과 4번의 성공은 각각 네 번이지만 연속 기록은 2와 3이에요. 숫자 0이 아닌 영문 O를 사용해요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "True or False?",
        "goal": "성공은 True, 실패는 False · 리스트의 첫 번호는 0이야",
        "explain": "A list can hold True and False. Each value tells you if a serve went in.",
        "example": "serves = [True, False, True]\nprint(serves[0])",
        "block": "[serves] 의 (2) 번째 항목",
        "predicts": [
          {
            "code": "serves = [True, False, True]\nprint(serves[1])",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": null,
        "coach": "문자열과 달리 따옴표를 쓰지 않아요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Did It Go In?",
        "goal": "if ok는 ok가 True일 때만 들여쓴 줄을 실행해 · 마지막 줄의 위치를 살펴봐",
        "explain": "If ok is True, the line inside the if runs. If ok is False, Python skips that line.",
        "example": "ok = True\nif ok:\n    print(\"Nice serve!\")",
        "block": "만일 <ok> 이라면",
        "predicts": [
          {
            "code": "ok = False\nif ok:\n    print(\"Nice serve!\")\nprint(\"Next\")",
            "inputs": [],
            "expected": "Next"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "다음 서브는 성공했어. 화면에 어떤 말이 나올까?",
          "code": "ok = True\nif ok:\n    print(\"Point!\")",
          "inputs": [],
          "expected": "Point!",
          "hints": [
            "True일 때만 안쪽을 실행해.",
            "Point!에서 느낌표를 잊지 마."
          ],
          "solution": "Point!"
        },
        "coach": "실패하면 Nice serve!를 건너뛰고 맨 왼쪽의 print만 실행해요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Keep Your Best",
        "goal": "현재 기록이 끊겨도 최고 기록 지키기",
        "explain": "A miss sends the current count back to zero. Use max to keep the better of the two counts.",
        "example": "best = 2\nrun = 3\nprint(max(best, run))",
        "predicts": [
          {
            "code": "best = 2\nrun = 0\nprint(max(best, run))",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": null,
        "coach": "run은 지금 연속 기록, best는 지금까지 최고예요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "One More Good Serve",
        "goal": "성공했을 때 하는 계산을 next_run 함수에 담기",
        "explain": "Call this function after a good serve. It gives back the current count plus one.",
        "example": "def next_run(run):\n    return run + 1\nprint(next_run(0))",
        "block": "결괏값 형태 (값 블록)",
        "predicts": [
          {
            "code": "def next_run(run):\n    return run + 1\nprint(next_run(2))",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": null,
        "coach": "성공했을 때만 부르는 함수예요. 실패했을 때는 기록을 0으로 정해요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Two Players",
        "goal": "두 선수의 연속 성공 횟수를 한 번씩 늘리고 더 긴 기록 고르기",
        "explain": "Both players make a good serve. Use the same function for each player and compare the results.",
        "example": "def next_run(run):\n    return run + 1\nprint(max(next_run(1), next_run(2)))",
        "predicts": [
          {
            "code": "def next_run(run):\n    return run + 1\nprint(max(next_run(1), next_run(3)))",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": null,
        "coach": "1에서 2가 되고 3에서 4가 돼요. 큰 값 하나를 골라요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Start Again",
        "goal": "성공하면 1을 더하고 실패하면 0으로 되돌리기",
        "intro": "if ok가 참이면 next_run에서 했던 것처럼 1을 더해. 거짓이면 화면은 else 줄을 건너뛰고 그 아래 run = 0으로 가. 마지막에는 현재 기록만 보여 줘.",
        "code": "run = 0\nfor ok in [True, True, False]:\n    if ok:\n        run += 1\n    else:\n        run = 0\nprint(run)",
        "inputs": [],
        "expected": "0",
        "trace": [
          {
            "line": 1,
            "vars": {
              "run": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "run": "0",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "run": "0",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "run": "1",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "run": "1",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "run": "1",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "run": "2",
              "ok": "True"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "run": "2",
              "ok": "False"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "run": "2",
              "ok": "False"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "run": "0",
              "ok": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "run": "0",
              "ok": "False"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "run": "0",
              "ok": "False"
            },
            "output": "0",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "실패 직후 한 번 성공했어. 현재 기록은?",
          "code": "def next_run(run):\n    return run + 1\nprint(next_run(0))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "실패하면 0으로 돌아가.",
            "next_run은 1을 더해."
          ],
          "solution": "1"
        },
        "coach": "L4의 if ok와 Unit 3의 else를 연결해요. 실패하면 else 안의 대입이 실행돼요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "The Record Stays",
        "goal": "지금 기록과 최고 기록을 두 상자에 나눠 담기",
        "intro": "이미 한 번 성공한 상태야. 한 번 더 성공하고 한 번 실패하면 run과 best 중 어느 쪽이 0이 될까? 이번에는 best를 출력해.",
        "code": "run = 1\nbest = 1\nfor ok in [True, False]:\n    if ok:\n        run += 1\n    else:\n        run = 0\n    best = max(best, run)\nprint(best)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "run": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "run": "1",
              "best": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "run": "1",
              "best": "1",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "run": "1",
              "best": "1",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "run": "2",
              "best": "1",
              "ok": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 8,
            "vars": {
              "run": "2",
              "best": "2",
              "ok": "True"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "run": "2",
              "best": "2",
              "ok": "False"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "run": "2",
              "best": "2",
              "ok": "False"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "run": "0",
              "best": "2",
              "ok": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "run": "0",
              "best": "2",
              "ok": "False"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "run": "0",
              "best": "2",
              "ok": "False"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 9,
            "vars": {
              "run": "0",
              "best": "2",
              "ok": "False"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": null,
        "coach": "실패 후 run이 0이 될 때 best가 2에서 바뀌지 않는 순간을 봐 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Scoreboard",
        "goal": "대문자를 고치고 최장 연속 성공 기록 계산하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Read the First Serve",
            "guide": "기록을 읽을 때 오류가 나. 첫 번째 성공 표시에서 글자 하나만 바꿔 봐.",
            "code": "serves = [true, False, True]\nprint(serves[0])",
            "inputs": [],
            "expected": "True",
            "hints": [
              "첫 표시와 마지막 표시를 비교해.",
              "첫 true의 t를 대문자 T로 바꿔."
            ],
            "solution": "serves = [True, False, True]\nprint(serves[0])"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Keep the Longest Streak",
            "guide": "실패했을 때의 숫자와 두 수 중 큰 값을 고르는 함수 이름을 채워 줘.",
            "code": "run = 0\nbest = 0\nfor ok in [True, True, False, True]:\n    if ok:\n        run += 1\n    else:\n        run = ___\n    best = ___(best, run)\nprint(best)",
            "inputs": [],
            "expected": "2",
            "hints": [
              "첫 칸은 새로 시작할 때의 수야.",
              "위에는 0, 아래에는 max를 써."
            ],
            "solution": "run = 0\nbest = 0\nfor ok in [True, True, False, True]:\n    if ok:\n        run += 1\n    else:\n        run = 0\n    best = max(best, run)\nprint(best)"
          }
        ],
        "celebrate": "최고 기록은 2번! 마지막에 한 번 성공한 것과 가장 길게 연속 성공한 기록을 따로 알아냈어.",
        "coach": "소문자 true는 이름으로 읽혀 NameError가 나요. 두 번째 기록의 현재 값은 1이고 최고 기록은 2예요."
      }
    ]
  },
  {
    "id": "unit15",
    "number": 15,
    "title": "Kendo League",
    "titleKo": "검도 리그전",
    "subject": "Sports & Counting",
    "concepts": [
      "pairs",
      "!=",
      "i < j",
      "counting opponents",
      "games(n)"
    ],
    "theme": {
      "main": "#282740",
      "accent": "#ffc489",
      "soft": "#494765"
    },
    "words": {
      "afternoon": [
        "the time after noon and before evening",
        "오후"
      ],
      "against": [
        "playing on the other side from someone",
        "~을 상대로"
      ],
      "choose": [
        "to pick one",
        "고르다"
      ],
      "club": [
        "a group that meets to do something together",
        "동아리"
      ],
      "face": [
        "to play against someone",
        "겨루다"
      ],
      "kendo": [
        "a sport in which players use bamboo swords",
        "검도"
      ],
      "league": [
        "a group of players who compete in a series of games",
        "리그"
      ],
      "opponent": [
        "the person you play against",
        "상대 선수"
      ],
      "play": [
        "to take part in a game",
        "경기하다"
      ],
      "reverse": [
        "in the opposite order",
        "거꾸로 된"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Kendo League",
        "goal": "같은지 비교하고 조건에 맞는 횟수 세기",
        "items": [
          {
            "kind": "predict",
            "from": "unit3",
            "code": "print(3 == 3)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print(12 // 2)",
            "inputs": [],
            "expected": "6"
          },
          {
            "kind": "order",
            "from": "unit8",
            "prompt": "1보다 큰 번호가 몇 개인지 세어 봐. if 줄은 한 번, 더하는 줄은 두 번 들여쓰고 마지막에 출력해.",
            "lines": [
              {
                "text": "hits = 0",
                "indent": 0
              },
              {
                "text": "for j in [1, 2, 3]:",
                "indent": 0
              },
              {
                "text": "if 1 < j:",
                "indent": 1
              },
              {
                "text": "hits += 1",
                "indent": 2
              },
              {
                "text": "print(hits)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "2"
          }
        ],
        "coach": "자기 번호보다 큰 번호를 세는 활동은 같은 경기를 두 번 기록하지 않는 규칙으로 이어져요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Kendo League",
        "goal": "두 선수의 기록에서 같은 경기를 한 번만 세는 방법 찾기",
        "paragraphs": [
          "Your kendo club is planning a league for 4 players. Each player has a number. You are player one. You can face players two, three and four. Each player will face every other player exactly once. How many games will the club need to fit into one afternoon?",
          "Each player writes down three names. You collect the lists and count 12 names in all. Look at the first two lists. Your name is on the second list, and the second player is on yours. Two players have written down the same game.",
          "Try a new rule for your game list. Keep a pair only when the smaller number comes first. Write one against two, but skip two against one. This also keeps a player from facing the same number on the other side. Can a computer use this rule to make the list?"
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to choose a number for a team",
            "How to build a scoreboard",
            "How to count each game just once"
          ],
          "answer": 2
        },
        "keySentences": [
          "Each player will face every other player exactly once.",
          "Two players have written down the same game.",
          "Keep a pair only when the smaller number comes first."
        ],
        "numberNotes": [
          {
            "number": "4",
            "note": "연습 리그에 참가하는 선수 수"
          },
          {
            "number": "12",
            "note": "네 명이 상대 이름을 세 개씩 적은 전체 횟수"
          },
          null
        ],
        "keyReasons": [
          "누가 누구와 몇 번 만나는지 알려 주는 규칙이야. 자신과는 경기를 하지 않아.",
          "이름을 모두 세면 왜 경기 수보다 큰 수가 나오는지 설명해. 두 선수의 목록에 같은 경기가 있어.",
          "작은 번호를 앞에 두면 반대 순서의 경기와 자신을 만나는 경우가 모두 빠져."
        ],
        "coach": "연습용 가상 리그예요. 모든 두 선수가 한 번씩만 겨룬다는 가정이에요. 경기 수는 각자의 상대 수를 합한 다음 두 선수의 기록이 같은 한 경기를 가리키므로 2로 나눠요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Count the Games",
        "goal": "A와 B의 한 경기를 AB라고 써 · AB와 BA는 같은 경기야 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "There are 4 players. How many other players can you face?",
            "answers": [
              "3"
            ],
            "hint": "네 명에서 나 한 명을 빼."
          },
          {
            "id": "q2",
            "prompt": "Each of 4 players writes 3 names. How many names are on the lists in all?",
            "answers": [
              "12"
            ],
            "hint": "한 명당 이름을 세 번씩 적어."
          },
          {
            "id": "q3",
            "prompt": "Here is the list without repeats. A plays B, C and D. B plays C and D. C plays D. How many games are on this list?",
            "answers": [
              "6"
            ],
            "hint": "AB, AC, AD / BC, BD / CD로 나눠 세어 봐."
          },
          {
            "id": "q4",
            "prompt": "Each of 10 players lists 9 other players. Each game appears twice. How many different games are there?",
            "answers": [
              "45"
            ],
            "hint": "10 × 9를 계산하고 둘로 나눠."
          },
          {
            "id": "q5",
            "prompt": "Each of 24 leagues has 45 games. How many games are there in all?",
            "answers": [
              "1080"
            ],
            "hint": "45 × 20과 45 × 4를 더해."
          }
        ],
        "coach": "3번에서 A로 시작하는 세 경기, B로 시작하는 두 경기, C로 시작하는 한 경기를 줄별로 읽어 주세요. 따로 그림이 없어도 짝이 보여요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Make Pairs",
        "goal": "두 번호를 차례로 짝짓기 · 예측에서는 1번과 2번을 12로 적어",
        "explain": "The outside loop picks the first player. The inside loop tries every number for the second player.",
        "example": "for i in [1, 2]:\n    for j in [1, 2]:\n        print(i, j)",
        "block": "(2) 번 반복하기 안에 (2) 번 반복하기",
        "predicts": [
          {
            "code": "for i in [1, 2]:\n    for j in [1, 2]:\n        last = i * 10 + j\nprint(last)",
            "inputs": [],
            "expected": "22"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "아직 자기 자신도 만나고 있어. 실행해서 두 번호가 같은 줄을 찾아봐.",
          "code": "for i in [1, 2]:\n    for j in [1, 2]:\n        print(i, j)",
          "inputs": [],
          "expected": "",
          "hints": [
            "한 줄이 한 쌍이야.",
            "첫 줄과 마지막 줄을 봐."
          ],
          "solution": "1 1과 2 2는 같은 번호끼리 만든 짝이야."
        },
        "coach": "아직 자신과의 짝도 포함돼요. last에서 십의 자리는 i, 일의 자리는 j예요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "A Different Player",
        "goal": "!=는 서로 다른지 물어봐 · True 또는 False로 답해",
        "explain": "The sign != asks if two values are different. The same number on both sides gives False.",
        "example": "print(3 != 1)",
        "block": "(1) ≠ (2)",
        "predicts": [
          {
            "code": "print(2 != 2)",
            "inputs": [],
            "expected": "False"
          },
          {
            "code": "print(1 != 2)",
            "inputs": [],
            "expected": "True"
          }
        ],
        "challenge": null,
        "coach": "느낌표 뒤에 등호가 붙어요. 같지 않다는 기호예요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Smaller Number First",
        "goal": "앞 번호가 더 작은 짝만 출력해 · 두 번호 사이에 공백 한 칸을 써 줘",
        "explain": "The smaller number goes first. If you keep the pair in that order, you skip the same game in reverse.",
        "example": "i = 1\nfor j in [1, 2]:\n    if i < j:\n        print(i, j)",
        "block": "(i) < (j)",
        "predicts": [
          {
            "code": "i = 2\nfor j in [1, 2, 3]:\n    if i < j:\n        print(i, j)",
            "inputs": [],
            "expected": "2 3"
          }
        ],
        "challenge": null,
        "coach": "2번과 1번의 경기는 1번이 먼저 적었어요. 2번은 자기보다 큰 번호만 적어요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Count the Opponents",
        "goal": "1번보다 큰 상대 세기 · 예측에서는 2번과 3번을 이미 셌어",
        "explain": "Start with zero games. Add one only when the other number is larger.",
        "example": "count = 0\nfor j in [1, 2, 3, 4]:\n    if 1 < j:\n        count += 1",
        "block": "[count] 에 (1) 만큼 더하기",
        "predicts": [
          {
            "code": "count = 2\nif 1 < 4:\n    count += 1\nprint(count)",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": null,
        "coach": "예측은 마지막 후보 4번을 확인하는 순간이에요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "A Rule for Any League",
        "goal": "n명은 상대가 n − 1명씩이야 · 같은 경기를 두 번 세므로 2로 나눠",
        "explain": "Each player lists every other player. Divide the total by two because each game is on two lists.",
        "example": "def games(n):\n    return n * (n - 1) // 2\nprint(games(3))",
        "block": "결괏값 형태 (값 블록)",
        "predicts": [
          {
            "code": "def games(n):\n    return n * (n - 1) // 2\nprint(games(4))",
            "inputs": [],
            "expected": "6"
          }
        ],
        "challenge": null,
        "coach": "n * (n - 1)은 상대 이름이 적힌 횟수예요. 이 수는 짝수라 // 2로 정확히 나눠져요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Who Can I Face?",
        "goal": "세 명 중 2번 선수가 만날 상대 수 세기",
        "intro": "이번에는 2번 선수의 상대만 찾아. 번호가 다르면 1을 더해. 2 != 2 상자에는 True나 False로 답해 줘.",
        "code": "count = 0\nfor j in [1, 2, 3]:\n    if 2 != j:\n        count += 1\nprint(count)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "count": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "count": "0",
              "j": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "count": "0",
              "j": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "count": "1",
              "j": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "count": "1",
              "j": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "count": "1",
              "j": "2",
              "2 != 2": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "count": "1",
              "j": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "count": "1",
              "j": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "count": "2",
              "j": "3"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "count": "2",
              "j": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "count": "2",
              "j": "3"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": null,
        "coach": "j가 2일 때 자기 자신이 빠지고 3일 때 다시 한 명 늘어나요. 전체 리그 경기 수와 구별해요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Count Each Game Once",
        "goal": "함수로 네 명의 전체 경기 수 계산하기",
        "intro": "n은 선수 수야. pairs에는 각 선수가 적은 상대 이름의 개수를 모두 더해 넣어. 그중 같은 경기를 두 번씩 센 걸 바로잡으면 total이 돼.",
        "code": "def games(n):\n    pairs = n * (n - 1)\n    return pairs // 2\ntotal = games(4)\nprint(total)",
        "inputs": [],
        "expected": "6",
        "trace": [
          {
            "line": 1,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {},
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "n": "4",
              "pairs": "12"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "n": "4",
              "pairs": "12"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "total": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "total": "6"
            },
            "output": "6",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "먼저 실행해 봐. 그다음 i < j의 <만 !=로 바꿔 봐. 같은 경기를 양쪽에서 기록하면 결과가 어떻게 될까?",
          "code": "games = 0\nfor i in [1, 2, 3, 4]:\n    for j in [1, 2, 3, 4]:\n        if i < j:\n            games += 1\nprint(games)",
          "inputs": [],
          "expected": "",
          "hints": [
            "!=는 자기 자신만 빼 줘.",
            "1번과 2번, 2번과 1번을 따로 세게 돼."
          ],
          "solution": "i < j이면 6, i != j이면 12야."
        },
        "coach": "함수 안에서 n과 pairs가 함께 떠요. 첫 상자에는 인원, 둘째에는 중복을 포함한 횟수를 넣어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Game List",
        "goal": "두 번 센 경기를 고치고 여섯 명의 경기 수 구하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the Double Count",
            "guide": "네 명인데 12경기라고 나와. 같은 경기를 두 번 센 계산을 return 줄에서 고쳐 봐.",
            "code": "def games(n):\n    return n * (n - 1)\nprint(games(4))",
            "inputs": [],
            "expected": "6",
            "hints": [
              "각 경기에는 선수가 두 명이야.",
              "return 줄의 끝에 // 2를 붙여."
            ],
            "solution": "def games(n):\n    return n * (n - 1) // 2\nprint(games(4))"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Six Players",
            "guide": "상대 수를 구할 때 뺄 수와 중복을 없앨 때 나눌 수를 순서대로 넣어 봐.",
            "code": "def games(n):\n    return n * (n - ___) // ___\nprint(games(6))",
            "inputs": [],
            "expected": "15",
            "hints": [
              "자기 자신 한 명을 빼고 두 사람이 적은 경기를 합쳐.",
              "첫 칸에 1, 둘째 칸에 2를 써."
            ],
            "solution": "def games(n):\n    return n * (n - 1) // 2\nprint(games(6))"
          }
        ],
        "celebrate": "대진표 완성! 네 명은 6경기, 여섯 명은 15경기야. 한 경기를 양쪽에서 기록한다는 걸 찾아냈어.",
        "coach": "전체 리그는 4명일 때 6경기, 6명일 때 15경기예요. 미션은 같은 경기를 한 번만 세는 이유에 집중해요."
      }
    ]
  },
  {
    "id": "unit16",
    "number": 16,
    "title": "Animal Speed Dictionary",
    "titleKo": "동물 속도 사전",
    "subject": "Nature & Data",
    "concepts": [
      "dictionary",
      "adding and changing a value",
      "looping through labels",
      "checking labels with in",
      "reading labels and values"
    ],
    "theme": {
      "main": "#3b2c12",
      "accent": "#ffd36e",
      "soft": "#5e4520"
    },
    "words": {
      "already": [
        "before now",
        "이미"
      ],
      "board": [
        "a flat piece that shows a game or a track",
        "게임판"
      ],
      "card": [
        "a small flat piece of paper with words on it",
        "카드"
      ],
      "cat": [
        "a small furry animal people often keep at home",
        "고양이"
      ],
      "cheetah": [
        "a wild cat with spots that can run very fast",
        "치타"
      ],
      "dictionary": [
        "in Python, a box that keeps labels with their values",
        "딕셔너리, 이름표와 값을 함께 담는 자료"
      ],
      "fall": [
        "to drop down to the ground",
        "떨어지다"
      ],
      "messy": [
        "not neat, with things all mixed up",
        "지저분한, 뒤죽박죽인"
      ],
      "pile": [
        "a lot of things lying on top of each other",
        "더미"
      ],
      "playground": [
        "an outside place where children play",
        "운동장, 놀이터"
      ],
      "real": [
        "true, not made up",
        "진짜의"
      ],
      "such": [
        "such as means for example",
        "such as로 쓰여 예를 들면"
      ],
      "track": [
        "the path that runners go around in a race",
        "경주로"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Review the Records",
        "goal": "조건에 맞는 기록 세기, 가장 작은 기록 찾기, 합계 구하기",
        "items": [
          {
            "kind": "predict",
            "from": "unit9",
            "code": "legs = [6, 4, 6, 8]\nhits = 0\nfor n in legs:\n    if n == 6:\n        hits += 1\nprint(hits)",
            "inputs": [],
            "expected": "2"
          },
          {
            "kind": "predict",
            "from": "unit10",
            "code": "print(min([18, 4, 27, 15]))",
            "inputs": [],
            "expected": "4"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "동물 카드 세 장의 속도를 더해서 155가 나오게 해 봐. 더하는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "total = 0",
                "indent": 0
              },
              {
                "text": "for s in [30, 25, 100]:",
                "indent": 0
              },
              {
                "text": "total += s",
                "indent": 1
              },
              {
                "text": "print(total)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "155"
          }
        ],
        "coach": "세 문제 모두 리스트를 다뤄요. 리스트는 0번, 1번처럼 자리 번호로 찾았는데, 이번 Unit에서는 cat, dog 같은 이름표로 찾는 딕셔너리를 배워요. 155는 L9 선택 도전에서 다시 나와요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Animal Card Race",
        "goal": "카드 더미에서 원하는 카드를 빨리 찾는 방법 생각해 보기",
        "paragraphs": [
          "Your class is running a pretend animal race on the playground. Each animal card has a name and a speed. The cat card says 30, and the dog card says 25. But the cards keep falling into a big messy pile. How can you find the cheetah card fast when the race starts?",
          "A Python dictionary works like a box of labeled cards. Each label, such as cat, points to one value, such as 30. You do not have to look through every card. You just ask for the label, and Python hands you its value right away. You can also change a value when a new record comes in.",
          "Then a cheetah card joins the race with a speed of 100. Later, the dog runs again and gets a new record of 28. Which animal is the fastest now? Python can visit every label one at a time, compare the values, and keep the name of the fastest animal. It can even add up all the speeds."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to find a card by its label",
            "How to make a real cheetah run",
            "How to draw a playground"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "30",
            "note": "고양이 카드에 적힌 속도(가상의 게임 숫자)"
          },
          null,
          {
            "number": "28",
            "note": "개가 다시 달려서 얻은 새 기록"
          }
        ],
        "keySentences": [
          "Each animal card has a name and a speed.",
          "Each label, such as cat, points to one value, such as 30.",
          "Python can visit every label one at a time, compare the values, and keep the name of the fastest animal."
        ],
        "keyReasons": [
          "카드 한 장에 이름과 속도가 짝으로 적혀 있어. 이 짝이 딕셔너리의 이름표와 값이 돼.",
          "앞 문단의 카드 더미 문제를 푸는 방법이야. 이름표만 말하면 값을 바로 꺼낼 수 있어.",
          "치타 추가, 개의 새 기록, 가장 빠른 동물 찾기를 모두 파이썬이 해 줄 수 있다는 문장이야. L8과 L9에서 직접 해 봐."
        ],
        "coach": "운동장 동물 카드 경주는 가상의 게임이고, 카드의 속도 숫자도 실제 동물 속도가 아니라 '1초에 움직이는 칸 수'로 정한 학습용 숫자예요. 진짜 치타가 고양이보다 얼마나 빠른지 궁금해하면 함께 찾아보세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: The Race Board",
        "goal": "카드의 속도는 1초에 움직이는 칸 수야 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "In the race game, the cat moves 30 steps each second. How many steps does it move in 12 seconds?",
            "answers": [
              "360"
            ],
            "hint": "10초 동안 간 칸과 2초 동안 간 칸을 따로 구해서 더해 봐."
          },
          {
            "id": "q2",
            "prompt": "The cheetah moves 100 steps each second, and the dog moves 25. How many more steps does the cheetah move than the dog in 8 seconds?",
            "answers": [
              "600"
            ],
            "hint": "1초마다 둘 사이가 몇 칸씩 벌어지는지 먼저 구해 봐."
          },
          {
            "id": "q3",
            "prompt": "The dog gets a new record of 28 steps each second. How many steps does the dog move in 25 seconds?",
            "answers": [
              "700"
            ],
            "hint": "25초는 100초의 4분의 1이야. 100초 동안 몇 칸 갈지 먼저 생각해 봐."
          },
          {
            "id": "q4",
            "prompt": "The race track is 1,500 steps long. The cheetah moves 100 steps each second. How many seconds does it need to finish?",
            "answers": [
              "15"
            ],
            "hint": "100칸씩 몇 번 가야 1,500칸이 될까?"
          },
          {
            "id": "q5",
            "prompt": "The cat and the dog start together. Each second, the cat moves 30 steps and the dog moves 28 steps. How far apart are they after 45 seconds?",
            "answers": [
              "90"
            ],
            "hint": "1초가 지날 때마다 둘 사이가 몇 칸씩 벌어지는지 먼저 구해 봐."
          }
        ],
        "coach": "칸 수는 가상의 게임 숫자예요. 2번과 5번은 '1초마다 벌어지는 칸 수'를 먼저 구하면 쉬워져요. 3번에서 막히면 28 × 100이 얼마인지부터 물어보세요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Make a Dictionary",
        "goal": "이름표로 값 꺼내기 · 상자에서 꺼낸 숫자만 써 줘",
        "explain": "A dictionary keeps each label with its value. Put the label in square brackets to get its value.",
        "example": "speed = {\"cat\": 30}\nprint(speed[\"cat\"])",
        "predicts": [
          {
            "code": "speed = {\"cat\": 30, \"dog\": 25}\nprint(speed[\"dog\"])",
            "inputs": [],
            "expected": "25"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 이름표 두 개의 값을 꺼내서 더했어. 결과는?",
          "code": "speed = {\"cat\": 30, \"dog\": 25}\nprint(speed[\"cat\"] + speed[\"dog\"])",
          "inputs": [],
          "expected": "55",
          "hints": [
            "이름표마다 값을 하나씩 꺼내 봐.",
            "cat은 30, dog는 25야. 둘을 더해."
          ],
          "solution": "55"
        },
        "coach": "리스트는 0번, 1번 같은 자리 번호로 꺼냈는데 딕셔너리는 이름표로 꺼내요. 두 가지를 비교해 말해 보게 해 주세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Add or Change a Card",
        "goal": "새 이름표 넣기와 값 바꾸기 · 둘은 같은 모양이야",
        "explain": "Write a label in square brackets and give it a value. A new label is added, but a label that is already there just gets a new value.",
        "example": "speed = {\"cat\": 30}\nspeed[\"cheetah\"] = 100\nprint(speed[\"cheetah\"])",
        "predicts": [
          {
            "code": "speed = {\"cat\": 30}\nspeed[\"dog\"] = 25\nprint(len(speed))",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "dog는 이미 있는 이름표야. 새 값을 넣은 뒤에 len은 몇일까?",
          "code": "speed = {\"dog\": 25}\nspeed[\"dog\"] = 28\nprint(len(speed))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "dog가 하나 더 생길까, 값만 바뀔까?",
            "이미 있는 이름표라서 값만 28로 바뀌고 이름표는 하나야."
          ],
          "solution": "1"
        },
        "coach": "len은 리스트에서처럼 항목 수를 세요. 새 이름표를 넣으면 늘어나고, 있는 이름표에 넣으면 그대로예요. 도전에서 2라고 답했다면 '카드가 두 장이 됐을까?'라고 물어보세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Visit Each Label",
        "goal": "for로 이름표를 하나씩 꺼내기 · 줄마다 하나씩 써 줘",
        "explain": "A for loop gives you one label at a time. It goes in the order the labels were added.",
        "example": "for name in {\"cat\": 30, \"dog\": 25}:\n    print(name)",
        "predicts": [
          {
            "code": "speed = {\"cat\": 30, \"dog\": 25}\nfor name in speed:\n    print(name)",
            "inputs": [],
            "expected": "cat\ndog"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "부엉이 카드를 새로 넣었어. 이름표가 어떤 순서로 나올까?",
          "code": "speed = {\"cat\": 30}\nspeed[\"owl\"] = 40\nfor name in speed:\n    print(name)",
          "inputs": [],
          "expected": "cat\nowl",
          "hints": [
            "새 이름표는 맨 뒤에 붙어.",
            "cat 다음에 owl이야. 숫자는 나오지 않아."
          ],
          "solution": "cat\nowl"
        },
        "coach": "name에는 값이 아니라 이름표가 들어가요. 숫자가 나올 거라고 예측했다면 L7에서 숫자를 꺼내는 방법을 배운다고 알려 주세요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Is the Card There?",
        "goal": "in으로 이름표가 있는지 확인하기 · True 또는 False로 써 줘",
        "explain": "Use in to ask if a label is in a dictionary. It checks the labels, not the values.",
        "example": "speed = {\"cat\": 30}\nprint(\"cat\" in speed)",
        "block": "[speed] 에 (cat) 이 포함되어 있는가?",
        "predicts": [
          {
            "code": "speed = {\"cat\": 30, \"dog\": 25}\nprint(\"tiger\" in speed)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "30은 사전 안에 분명히 있어. 그런데 결과는?",
          "code": "speed = {\"cat\": 30, \"dog\": 25}\nprint(30 in speed)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "in은 이름표를 찾아. 값은 찾지 않아.",
            "30은 이름표가 아니라 값이야. 그래서 False야."
          ],
          "solution": "False"
        },
        "coach": "Unit 9의 리스트에서는 in이 값을 찾았어요. 딕셔너리에서는 이름표만 찾아요. 도전에서 True라고 했다면 '30이 카드 이름이야, 카드에 적힌 숫자야?'라고 물어보세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Labels and Values Together",
        "goal": "반복하면서 이름표와 값을 함께 꺼내기",
        "explain": "The loop gives you a label in name. Then speed[name] gives you the value for that label.",
        "example": "speed = {\"cat\": 30}\nfor name in speed:\n    print(name, speed[name])",
        "predicts": [
          {
            "code": "speed = {\"cat\": 30, \"dog\": 25}\nfor name in speed:\n    print(name, speed[name])",
            "inputs": [],
            "expected": "cat 30\ndog 25"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "개가 새 기록 28을 세웠어. 첫 줄의 숫자 하나만 바꿔서 dog 28이 나오게 해 봐.",
          "code": "speed = {\"cat\": 30, \"dog\": 25}\nfor name in speed:\n    print(name, speed[name])",
          "inputs": [],
          "expected": "cat 30\ndog 28",
          "hints": [
            "바꿀 것은 dog 옆의 숫자야.",
            "25를 28로 바꿔."
          ],
          "solution": "speed = {\"cat\": 30, \"dog\": 28}\nfor name in speed:\n    print(name, speed[name])"
        },
        "coach": "L5에서 꺼낸 name을 L3처럼 대괄호에 넣으면 값이 나와요. name은 이름표, speed[name]은 값이라는 걸 소리 내어 구별해 보게 해 주세요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Find the Fastest Animal",
        "goal": "이름표를 돌면서 가장 빠른 동물의 이름 남기기",
        "intro": "best에는 지금까지 가장 빠른 동물의 이름표가 들어가. speed[best]는 그 동물의 속도야. 더 빠른 동물을 만날 때만 best를 바꿔. 상자에 이름표를 쓸 때는 따옴표를 빼 줘.",
        "code": "best = \"cat\"\nspeed = {\"cat\": 30, \"dog\": 25, \"cheetah\": 100}\nfor name in speed:\n    if speed[name] > speed[best]:\n        best = name\nprint(best)",
        "inputs": [],
        "expected": "cheetah",
        "trace": [
          {
            "line": 1,
            "vars": {
              "best": "cat"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "best": "cat",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "best": "cat",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "cat"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "best": "cat",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "cat"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "best": "cat",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "dog"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "best": "cat",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "dog"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "best": "cat",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "cheetah"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "best": "cat",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "cheetah"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "best": "cheetah",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "cheetah"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "best": "cheetah",
              "speed": "{'cat': 30, 'dog': 25, 'cheetah': 100}",
              "name": "cheetah"
            },
            "output": "cheetah",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "개가 엄청 빨라져서 120이 됐어. 이번에는 누가 가장 빠를까?",
          "code": "best = \"cat\"\nspeed = {\"cat\": 30, \"dog\": 120, \"cheetah\": 100}\nfor name in speed:\n    if speed[name] > speed[best]:\n        best = name\nprint(best)",
          "inputs": [],
          "expected": "dog",
          "hints": [
            "dog를 만났을 때 best가 바뀌어.",
            "cheetah의 100은 dog의 120보다 작아서 best가 그대로야."
          ],
          "solution": "dog"
        },
        "coach": "Unit 7의 최고 기록 찾기를 딕셔너리로 다시 해요. 처음 name에 들어가는 이름표와, best가 cat에서 cheetah로 바뀌는 순간을 물어요. dog를 만났을 때 best가 왜 그대로인지 물어보세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Add Up the Records",
        "goal": "값을 바꾼 뒤 모든 값을 꺼내 더하기",
        "intro": "먼저 dog의 기록을 28로 바꿔. 그다음 이름표를 하나씩 돌면서 그 값을 total에 더해 봐.",
        "code": "speed = {\"cat\": 30, \"dog\": 25}\nspeed[\"dog\"] = 28\ntotal = 0\nfor name in speed:\n    total += speed[name]\nprint(total)",
        "inputs": [],
        "expected": "58",
        "trace": [
          {
            "line": 1,
            "vars": {
              "speed": "{'cat': 30, 'dog': 25}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "speed": "{'cat': 30, 'dog': 28}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "speed": "{'cat': 30, 'dog': 28}",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "speed": "{'cat': 30, 'dog': 28}",
              "total": "0",
              "name": "cat"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "speed": "{'cat': 30, 'dog': 28}",
              "total": "30",
              "name": "cat"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "speed": "{'cat': 30, 'dog': 28}",
              "total": "30",
              "name": "dog"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "speed": "{'cat': 30, 'dog': 28}",
              "total": "58",
              "name": "dog"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "speed": "{'cat': 30, 'dog': 28}",
              "total": "58",
              "name": "dog"
            },
            "output": "58",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 치타 카드를 새로 넣고 더했어. 워밍업에서 본 수가 나올까?",
          "code": "speed = {\"cat\": 30, \"dog\": 25}\nspeed[\"cheetah\"] = 100\ntotal = 0\nfor name in speed:\n    total += speed[name]\nprint(total)",
          "inputs": [],
          "expected": "155",
          "hints": [
            "새 이름표가 하나 늘어서 세 번 더해.",
            "30 + 25 + 100이야."
          ],
          "solution": "155"
        },
        "coach": "L4의 값 바꾸기, L7의 값 꺼내기, Unit 5의 누적을 연결해요. 딕셔너리 상자는 예측하지 않고 total이 30, 58로 바뀌는 순간만 물어요. 도전의 155는 워밍업의 합계와 같아요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Card Box",
        "goal": "틀린 이름표를 고치고, 이름표가 있을 때만 새 기록 저장하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Find the Cheetah",
            "guide": "치타의 속도를 꺼내려는데 KeyError가 났어. 에러 마지막 줄에 어떤 이름표가 적혀 있는지 읽고 고쳐 봐.",
            "code": "speed = {\"cat\": 30, \"dog\": 25, \"cheetah\": 100}\nprint(speed[\"cheeta\"])",
            "inputs": [],
            "expected": "100",
            "hints": [
              "KeyError는 사전에 없는 이름표를 찾았다는 뜻이야. 첫 줄의 이름표와 글자를 하나씩 비교해 봐.",
              "cheeta 끝에 h를 붙여서 cheetah로 고쳐."
            ],
            "solution": "speed = {\"cat\": 30, \"dog\": 25, \"cheetah\": 100}\nprint(speed[\"cheetah\"])"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Save the New Record",
            "guide": "개가 새 기록을 세웠어. 사전에 dog 이름표가 있을 때만 값을 바꾸려고 해. 빈칸 두 곳을 채워서 28이 나오게 해 봐.",
            "code": "speed = {\"cat\": 30, \"dog\": 25, \"cheetah\": 100}\nname = \"dog\"\nif name ___ speed:\n    speed[name] = ___\nprint(speed[\"dog\"])",
            "inputs": [],
            "expected": "28",
            "hints": [
              "이름표가 있는지 묻는 단어는 L6에서 배웠어. 새 기록은 글에 나와.",
              "첫 칸에 in, 둘째 칸에 28을 넣어."
            ],
            "solution": "speed = {\"cat\": 30, \"dog\": 25, \"cheetah\": 100}\nname = \"dog\"\nif name in speed:\n    speed[name] = 28\nprint(speed[\"dog\"])"
          }
        ],
        "celebrate": "동물 카드 상자 완성! 철자를 고쳐 치타의 100을 찾고, 개의 새 기록 28도 저장했어.",
        "coach": "a는 실제로 KeyError가 나요. 에러 메시지에 'cheeta'가 그대로 보여서 무엇이 틀렸는지 찾기 쉬워요. b는 L6의 in과 L4의 값 바꾸기를 함께 써요."
      }
    ]
  },
  {
    "id": "unit17",
    "number": 17,
    "title": "Treasure Grid",
    "titleKo": "보물 격자 지도",
    "subject": "Maps & Math",
    "concepts": [
      "a grid as a list of rows",
      "grid[row][col]",
      "changing a square",
      "for row in grid",
      "a loop inside a loop"
    ],
    "theme": {
      "main": "#4a1d3a",
      "accent": "#ffb3d9",
      "soft": "#6e2d57"
    },
    "words": {
      "bake": [
        "to cook in an oven",
        "굽다"
      ],
      "boat": [
        "a small thing that floats and carries people on water",
        "배, 보트"
      ],
      "bury": [
        "to put something under the ground",
        "묻다"
      ],
      "buried": [
        "put under the ground",
        "묻힌"
      ],
      "cake": [
        "a sweet baked food",
        "케이크"
      ],
      "careful": [
        "paying attention so you do not make a mistake",
        "조심하는"
      ],
      "dig": [
        "to make a hole in the ground",
        "땅을 파다"
      ],
      "dug": [
        "made a hole, past form of dig",
        "팠다, dig의 과거형"
      ],
      "drawn": [
        "made as a picture, a form of draw",
        "그려진"
      ],
      "gem": [
        "a pretty, shiny stone that is worth a lot",
        "보석"
      ],
      "grid": [
        "boxes lined up in rows and columns",
        "격자, 칸으로 나눈 표"
      ],
      "island": [
        "land with water all around it",
        "섬"
      ],
      "mix": [
        "mix up means to confuse one thing with another",
        "mix up으로 쓰여 헷갈리다"
      ],
      "pirate": [
        "a person who robs ships at sea",
        "해적"
      ],
      "sail": [
        "to travel on water in a boat",
        "배를 타고 가다"
      ],
      "swap": [
        "to change places with each other",
        "서로 바꾸다"
      ],
      "treasure": [
        "gold, gems or other things worth a lot",
        "보물"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Labels, Loops and Lists",
        "goal": "이름표로 값 꺼내기, 칸 수 세기, 리스트 합계 구하기",
        "items": [
          {
            "kind": "predict",
            "from": "unit16",
            "code": "speed = {\"cat\": 30, \"dog\": 25}\nprint(speed[\"dog\"])",
            "inputs": [],
            "expected": "25"
          },
          {
            "kind": "predict",
            "from": "unit13",
            "code": "count = 0\nfor i in [1, 2]:\n    for j in [1, 2]:\n        count += 1\nprint(count)",
            "inputs": [],
            "expected": "4"
          },
          {
            "kind": "order",
            "from": "unit7",
            "prompt": "보석 3개와 5개를 더해서 8이 나오게 해 봐. 더하는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "gems = [3, 5]",
                "indent": 0
              },
              {
                "text": "total = 0",
                "indent": 0
              },
              {
                "text": "for g in gems:",
                "indent": 0
              },
              {
                "text": "total += g",
                "indent": 1
              },
              {
                "text": "print(total)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "8"
          }
        ],
        "coach": "두 번째 문제는 Unit 13의 2×2 칸 세기예요. 오늘은 줄과 칸으로 된 표를 리스트 하나에 담아요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Treasure Grid",
        "goal": "보물 지도에서 칸을 찾을 때 줄 번호와 칸 번호를 어떤 순서로 말하는지 찾기",
        "paragraphs": [
          "Your team finds an old treasure map. The island is drawn as a grid with two rows and two columns, so it has four squares. Each square shows how many gems are buried there. The top row says 3 and 9. Which square should you dig first if you want the most gems?",
          "To find a square, you need two numbers. First say the row, then say the column. In Python, the top row is row 0 and the left column is column 0, just like a list. So grid[0][1] means row 0, column 1. That square has 9 gems. Be careful not to mix up the two numbers!",
          "The second row says 7 and 2. A storm moves some gems, so one square changes. Counting every square by hand takes time on a bigger map. Python can visit each row, then each square in that row, and add up all the gems for you. How many gems are on the whole island?"
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to bake a cake",
            "How to find gems on a map grid",
            "How to sail a boat"
          ],
          "answer": 1
        },
        "numberNotes": [
          {
            "number": "9",
            "note": "윗줄 오른쪽 칸에 묻힌 보석 수"
          },
          null,
          {
            "number": "7",
            "note": "둘째 줄 왼쪽 칸에 묻힌 보석 수"
          }
        ],
        "keySentences": [
          "Each square shows how many gems are buried there.",
          "First say the row, then say the column.",
          "Python can visit each row, then each square in that row, and add up all the gems for you."
        ],
        "keyReasons": [
          "지도의 칸마다 숫자가 하나씩 있다는 걸 알려 줘. 이 숫자들이 표 모양 리스트에 들어가.",
          "칸을 찾을 때 꼭 지켜야 하는 순서야. 줄이 먼저, 칸이 나중이야.",
          "중첩 반복이 하는 일을 한 문장으로 설명해. L7과 L9에서 직접 해 봐."
        ],
        "coach": "보물섬과 보석 수는 가상 설정이에요. 수학 시간의 (x, y) 좌표와 섞지 않으려고 이 Unit에서는 '몇 번째 줄, 몇 번째 칸'으로만 말해요. 줄 번호와 칸 번호 모두 0부터 세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Counting Squares",
        "goal": "줄 수와 칸 수로 격자의 칸과 보석 세기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "A big treasure map has 12 rows. Each row has 15 squares. How many squares are on the map?",
            "answers": [
              "180"
            ],
            "hint": "10줄과 2줄로 나눠서 구한 뒤 더해 봐."
          },
          {
            "id": "q2",
            "prompt": "Each of those 180 squares has 6 gems. How many gems are on the whole map?",
            "answers": [
              "1080"
            ],
            "hint": "100칸과 80칸으로 나눠서 생각해 봐."
          },
          {
            "id": "q3",
            "prompt": "On our island, row 0 has 3 and 9 gems. Row 1 has 7 and 2 gems. How many gems are on the island in all?",
            "answers": [
              "21"
            ],
            "hint": "줄마다 먼저 더한 다음 두 줄의 합을 더해 봐."
          },
          {
            "id": "q4",
            "prompt": "A pirate map has 8 rows with 8 squares in each row. A pirate digs every square in 3 of the rows. How many squares does he dig?",
            "answers": [
              "24"
            ],
            "hint": "한 줄에 몇 칸인지 먼저 생각해 봐."
          },
          {
            "id": "q5",
            "prompt": "On that 8 by 8 map, the pirate has dug 24 squares. How many squares are still left to dig?",
            "answers": [
              "40"
            ],
            "hint": "지도 전체의 칸 수를 먼저 구해 봐."
          }
        ],
        "coach": "3번의 21은 L7 선택 도전에서 파이썬으로 다시 확인해요. 5번은 전체 칸 수 64를 먼저 구해야 해요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "One Row at a Time",
        "goal": "표 리스트에서 줄 하나 꺼내기 · 예측할 때 [ ]와 쉼표도 써 줘",
        "explain": "A grid is a list of rows. grid[0] gives you the first row, and that row is a list too.",
        "example": "grid = [[3, 9], [7, 2]]\nprint(grid[0])",
        "predicts": [
          {
            "code": "grid = [[3, 9], [7, 2]]\nprint(grid[1])",
            "inputs": [],
            "expected": "[7, 2]"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "len은 이 표에서 무엇을 셀까? 칸 수일까, 줄 수일까?",
          "code": "grid = [[3, 9], [7, 2]]\nprint(len(grid))",
          "inputs": [],
          "expected": "2",
          "hints": [
            "grid 안에 리스트가 몇 개 들어 있지?",
            "줄이 두 개야. 칸 수가 아니라 줄 수를 세."
          ],
          "solution": "2"
        },
        "coach": "큰 대괄호 안에 작은 리스트(줄)가 두 개 들어 있어요. 예측에서 [7, 2]의 대괄호까지 쓰는지 봐 주세요. 도전에서 4라고 했다면 '바깥 리스트에 든 건 숫자일까, 줄일까?'라고 물어보세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "One Square",
        "goal": "줄 번호를 먼저, 칸 번호를 나중에 쓰기",
        "explain": "Use two pairs of brackets. The first number picks the row, and the second number picks the square in that row.",
        "example": "grid = [[3, 9], [7, 2]]\nprint(grid[0][1])",
        "predicts": [
          {
            "code": "grid = [[3, 9], [7, 2]]\nprint(grid[1][0])",
            "inputs": [],
            "expected": "7"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "두 번호의 순서만 바꿔서 두 칸을 보여 줬어. 뭐가 나올까?",
          "code": "grid = [[3, 9], [7, 2]]\nprint(grid[0][1], grid[1][0])",
          "inputs": [],
          "expected": "9 7",
          "hints": [
            "앞 번호가 줄, 뒤 번호가 칸이야.",
            "0번 줄 1번 칸은 9, 1번 줄 0번 칸은 7이야."
          ],
          "solution": "9 7"
        },
        "coach": "grid[1][0]은 grid[1]로 줄 [7, 2]를 꺼낸 다음 그 줄의 0번을 꺼내는 거예요. 두 단계로 나눠 말해 보게 해 주세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Change a Square",
        "goal": "칸 하나의 값을 바꾸기",
        "explain": "Put the row and the square in brackets, then use = to give that square a new value.",
        "example": "grid = [[3, 9], [7, 2]]\ngrid[1][1] = 5\nprint(grid[1][1])",
        "predicts": [
          {
            "code": "grid = [[3, 9], [7, 2]]\ngrid[0][0] = 8\nprint(grid[0])",
            "inputs": [],
            "expected": "[8, 9]"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "폭풍이 1번 줄 0번 칸의 보석을 모두 가져갔어. 두 번째 줄의 번호만 고쳐서 [0, 2]가 나오게 해 봐.",
          "code": "grid = [[3, 9], [7, 2]]\ngrid[0][1] = 0\nprint(grid[1])",
          "inputs": [],
          "expected": "[0, 2]",
          "hints": [
            "바꿀 칸은 1번 줄에 있어. 줄 번호가 먼저야.",
            "grid[1][0] = 0이 되도록 두 번호를 고쳐."
          ],
          "solution": "grid = [[3, 9], [7, 2]]\ngrid[1][0] = 0\nprint(grid[1])"
        },
        "coach": "Unit 16에서 딕셔너리 값을 바꾼 것과 같은 = 모양이에요. 줄 전체가 출력될 때 바뀐 칸만 달라지는지 확인해요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Row by Row",
        "goal": "for로 한 줄씩 꺼내기 · 줄마다 한 줄씩 써 줘",
        "explain": "A for loop over a grid gives you one row at a time. Each row is a list, so sum works on it.",
        "example": "for row in [[3, 9], [7, 2]]:\n    print(row)",
        "predicts": [
          {
            "code": "grid = [[3, 9], [7, 2]]\nfor row in grid:\n    print(sum(row))",
            "inputs": [],
            "expected": "12\n9"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 줄마다 0번 칸만 보여 줘. 무엇이 나올까?",
          "code": "grid = [[3, 9], [7, 2]]\nfor row in grid:\n    print(row[0])",
          "inputs": [],
          "expected": "3\n7",
          "hints": [
            "row에는 줄 하나가 통째로 들어가.",
            "첫 줄의 0번은 3, 둘째 줄의 0번은 7이야."
          ],
          "solution": "3\n7"
        },
        "coach": "row는 숫자가 아니라 줄(리스트)이에요. 그래서 sum(row)와 row[0]을 쓸 수 있어요. 도전의 3, 7은 왼쪽 세로줄이에요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Every Square",
        "goal": "줄 안의 칸까지 하나씩 꺼내기 · 마지막에 남는 칸을 찾아봐",
        "explain": "Put a loop inside a loop. The outside loop picks a row, and the inside loop visits each square in that row.",
        "example": "for row in [[3, 9], [7, 2]]:\n    for x in row:\n        print(x)",
        "predicts": [
          {
            "code": "for row in [[3, 9], [7, 2]]:\n    for x in row:\n        last = x\nprint(last)",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "섬 전체의 보석을 더해 봐. 수학 3번의 답과 같을까?",
          "code": "total = 0\nfor row in [[3, 9], [7, 2]]:\n    for x in row:\n        total += x\nprint(total)",
          "inputs": [],
          "expected": "21",
          "hints": [
            "칸 네 개를 모두 더해.",
            "3 + 9 + 7 + 2야."
          ],
          "solution": "21"
        },
        "coach": "Unit 13의 중첩 반복과 같은 모양이에요. 바깥 반복이 줄을 고르고, 안쪽 반복이 그 줄의 칸을 돌아요. 예측의 2는 마지막 줄의 마지막 칸이에요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "The Left Column",
        "goal": "세로줄 하나의 보석 합 구하기",
        "intro": "r은 줄 번호야. grid[r][0]은 r번 줄의 0번 칸(왼쪽 세로줄)이야. total이 어떻게 커지는지 따라가 봐.",
        "code": "grid = [[3, 9], [7, 2]]\ntotal = 0\nfor r in range(2):\n    total += grid[r][0]\nprint(total)",
        "inputs": [],
        "expected": "10",
        "trace": [
          {
            "line": 1,
            "vars": {
              "grid": "[[3, 9], [7, 2]]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "grid": "[[3, 9], [7, 2]]",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "grid": "[[3, 9], [7, 2]]",
              "total": "0",
              "r": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "grid": "[[3, 9], [7, 2]]",
              "total": "3",
              "r": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "grid": "[[3, 9], [7, 2]]",
              "total": "3",
              "r": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "grid": "[[3, 9], [7, 2]]",
              "total": "10",
              "r": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "grid": "[[3, 9], [7, 2]]",
              "total": "10",
              "r": "1"
            },
            "output": "10",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 1번 칸(오른쪽 세로줄)을 더했어. total은?",
          "code": "grid = [[3, 9], [7, 2]]\ntotal = 0\nfor r in range(2):\n    total += grid[r][1]\nprint(total)",
          "inputs": [],
          "expected": "11",
          "hints": [
            "r이 0일 때와 1일 때 1번 칸을 꺼내.",
            "9 + 2야."
          ],
          "solution": "11"
        },
        "coach": "Unit 4의 range, L4의 grid[줄][칸], Unit 5의 누적을 연결해요. 줄 번호 r은 바뀌고 칸 번호 0은 그대로라 세로줄 하나만 더해져요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Gem Points",
        "goal": "중첩 반복으로 모든 칸의 점수 보여 주기",
        "intro": "보석 하나가 10점이야. 바깥 반복이 줄을, 안쪽 반복이 칸을 돌아. 다음 줄로 내려갈 때 row와 x가 언제 바뀌는지 지켜봐. 줄을 예측할 때는 [ ]와 쉼표도 써 줘.",
        "code": "for row in [[3, 9], [7, 2]]:\n    for x in row:\n        print(x * 10)",
        "inputs": [],
        "expected": "30\n90\n70\n20",
        "trace": [
          {
            "line": 1,
            "vars": {
              "row": "[3, 9]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "row": "[3, 9]",
              "x": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "row": "[3, 9]",
              "x": "3"
            },
            "output": "30",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "row": "[3, 9]",
              "x": "9"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "row": "[3, 9]",
              "x": "9"
            },
            "output": "90",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "row": "[3, 9]",
              "x": "9"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "row": "[7, 2]",
              "x": "9"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "row": "[7, 2]",
              "x": "7"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "row": "[7, 2]",
              "x": "7"
            },
            "output": "70",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "row": "[7, 2]",
              "x": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "row": "[7, 2]",
              "x": "2"
            },
            "output": "20",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "row": "[7, 2]",
              "x": "2"
            },
            "output": "",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "5개보다 많은 칸만 보여 주면 무엇이 나올까?",
          "code": "for row in [[3, 9], [7, 2]]:\n    for x in row:\n        if x > 5:\n            print(x)",
          "inputs": [],
          "expected": "9\n7",
          "hints": [
            "3, 9, 7, 2 중에서 5보다 큰 수를 찾아.",
            "9와 7이 차례로 나와."
          ],
          "solution": "9\n7"
        },
        "coach": "안쪽 반복이 끝나면 안쪽 for 줄을 한 번 더 확인하고 바깥 for 줄로 올라가요. 이때 x는 아직 9로 남아 있다가 새 줄의 첫 칸 7로 바뀌어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Dig the Right Square",
        "goal": "뒤바뀐 번호를 고치고, 바뀐 칸을 한 줄로 직접 써 보기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Swap the Numbers",
            "guide": "1번 줄 0번 칸의 보석 수를 보여 주려는데 9가 나와. 에러는 없어. 어디가 뒤바뀌었을까?",
            "code": "grid = [[3, 9], [7, 2]]\nprint(grid[0][1])",
            "inputs": [],
            "expected": "7",
            "hints": [
              "앞 번호는 줄, 뒤 번호는 칸이야. 1번 줄 0번 칸을 다시 말해 봐.",
              "grid[0][1]의 두 번호 자리를 서로 바꿔."
            ],
            "solution": "grid = [[3, 9], [7, 2]]\nprint(grid[1][0])"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "After the Storm",
            "guide": "폭풍이 지나가서 1번 줄 1번 칸의 보석이 5개가 됐어. 빈칸(___) 줄에 그 칸을 5로 바꾸는 한 줄을 직접 써 봐. 빈칸을 먼저 채우고 실행해.",
            "code": "grid = [[3, 9], [7, 2]]\n___\nprint(grid[1])",
            "inputs": [],
            "expected": "[7, 5]",
            "hints": [
              "L5에서 칸을 바꿀 때 = 를 썼어. 줄 번호와 칸 번호를 먼저 정해 봐.",
              "grid[___][___] = ___ 모양이야."
            ],
            "solution": "grid = [[3, 9], [7, 2]]\ngrid[1][1] = 5\nprint(grid[1])"
          }
        ],
        "celebrate": "보물 지도 완성! 줄 번호를 먼저, 칸 번호를 나중에 쓰면 어떤 칸이든 찾고 바꿀 수 있어.",
        "coach": "a는 에러 없이 다른 칸이 나오는 버그예요. b는 처음으로 한 줄을 직접 쓰는 문제예요. 힌트 2도 뼈대만 보여 줘요. print(grid[1])로 [7, 5]가 나와야 성공이에요."
      }
    ]
  },
  {
    "id": "unit18",
    "number": 18,
    "title": "Water Tank Race",
    "titleKo": "물탱크 채우기",
    "subject": "Science & Math",
    "concepts": [
      "while",
      "filling to a goal",
      "counting down with -=",
      "break",
      "break before or after print"
    ],
    "theme": {
      "main": "#4b3b0f",
      "accent": "#7fd8ff",
      "soft": "#6b5520"
    },
    "words": {
      "bike": [
        "a bicycle with two wheels",
        "자전거"
      ],
      "bucket": [
        "an open container for carrying water",
        "양동이"
      ],
      "emergency": [
        "a sudden danger that needs action right away",
        "비상, 위급한 상황"
      ],
      "fuel": [
        "something that is burned to make a machine go",
        "연료"
      ],
      "garden": [
        "a place where people grow plants",
        "텃밭, 정원"
      ],
      "goal": [
        "the result you are trying to reach",
        "목표"
      ],
      "grid": [
        "boxes lined up in rows and columns",
        "격자"
      ],
      "hose": [
        "a long tube that carries water",
        "호스"
      ],
      "know": [
        "to have the facts about something",
        "알다"
      ],
      "least": [
        "at least means that much or more",
        "at least로 쓰여 적어도"
      ],
      "might": [
        "could possibly",
        "~일지도 모른다"
      ],
      "program": [
        "a set of instructions for a computer",
        "프로그램"
      ],
      "shown": [
        "made to be seen, a form of show",
        "보이는"
      ],
      "someone": [
        "a person, but we do not say who",
        "누군가"
      ],
      "tall": [
        "high from bottom to top",
        "키가 큰, 높은"
      ],
      "tank": [
        "a large container that holds water",
        "물탱크"
      ],
      "until": [
        "up to the time when",
        "~할 때까지"
      ],
      "valve": [
        "a part that opens or closes to control water",
        "밸브, 물을 막거나 여는 장치"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Grids and Goals",
        "goal": "격자 칸 꺼내기, 크기 비교하기, 조금씩 더하기",
        "items": [
          {
            "kind": "predict",
            "from": "unit17",
            "code": "grid = [[3, 9], [7, 2]]\nprint(grid[1][0])",
            "inputs": [],
            "expected": "7"
          },
          {
            "kind": "predict",
            "from": "unit3",
            "code": "print(25 >= 40)",
            "inputs": [],
            "expected": "False"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "물 10L에 15L씩 두 번 부어서 40이 나오게 해 봐. 네 줄 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "water = 10",
                "indent": 0
              },
              {
                "text": "water += 15",
                "indent": 0
              },
              {
                "text": "water += 15",
                "indent": 0
              },
              {
                "text": "print(water)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "40"
          }
        ],
        "coach": "세 번째 문제처럼 몇 번 부을지 미리 알면 줄을 그만큼 쓰면 돼요. 오늘은 몇 번 부을지 모를 때 쓰는 while을 배워요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Garden Tank",
        "goal": "몇 번 반복할지 모를 때 어떻게 멈추는지 찾기",
        "paragraphs": [
          "Your class has a big water tank for the school garden. You fill it with a bucket that holds 15 liters. The tank needs 40 liters before the plants can be watered. How many buckets will you need? You might not know at the start, so you keep pouring and checking.",
          "A for loop is good when you know how many times to repeat. A while loop is different. It keeps going while a rule is true, like water < 40. Each time, Python checks the rule again. When the rule becomes false, the loop stops. If the rule never becomes false, the loop never ends!",
          "The tank also has an emergency valve. If the water gets too close to the top, someone opens the valve and stops pouring right away, even before the plan is finished. In Python, break works like that valve. It stops the loop at once, and the program goes on to the next line after the loop."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to grow tomatoes",
            "How to fix a bike",
            "How to keep filling until you reach a goal"
          ],
          "answer": 2
        },
        "numberNotes": [
          {
            "number": "40",
            "note": "식물에 물을 주기 전에 탱크에 채워야 하는 물의 양(L)"
          },
          null,
          null
        ],
        "keySentences": [
          "You might not know at the start, so you keep pouring and checking.",
          "It keeps going while a rule is true, like water < 40.",
          "In Python, break works like that valve."
        ],
        "keyReasons": [
          "몇 번 부을지 모르는 상황이 while이 필요한 이유야.",
          "while의 규칙을 한 문장으로 알려 줘. 조건이 True인 동안만 반복해.",
          "비상 밸브 이야기가 break가 하는 일을 설명해. 조건과 상관없이 반복을 바로 멈춰."
        ],
        "coach": "학교 텃밭 물탱크와 양동이 크기는 가상 설정이에요. 2문단 마지막 문장처럼 조건이 끝까지 True면 반복이 끝나지 않아요. 사이트는 30만 줄이 넘으면 자동으로 멈추고 안내해요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Until It Is Full",
        "goal": "목표에 닿을 때까지 몇 번 반복해야 하는지 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "The tank starts empty. Each bucket adds 15 liters. How many buckets do you need to have at least 40 liters?",
            "answers": [
              "3"
            ],
            "hint": "15, 30, …처럼 한 통씩 더해 보면서 처음으로 40 이상이 되는 때를 찾아."
          },
          {
            "id": "q2",
            "prompt": "After those buckets, the tank holds 45 liters. The goal was 40 liters. How many extra liters are in the tank?",
            "answers": [
              "5"
            ],
            "hint": "넘친 양은 들어 있는 양에서 목표를 뺀 만큼이야."
          },
          {
            "id": "q3",
            "prompt": "A bigger tank needs 1,000 liters. A hose adds 125 liters each minute. How many minutes does it take to fill it?",
            "answers": [
              "8"
            ],
            "hint": "125를 몇 번 더하면 1,000이 될까? 125 × 4부터 구해 봐."
          },
          {
            "id": "q4",
            "prompt": "A plant is 1 centimeter tall. It doubles its height every week. After how many weeks is it at least 16 centimeters tall?",
            "answers": [
              "4"
            ],
            "hint": "1, 2, …처럼 두 배씩 적어 보며 주를 세어 봐."
          },
          {
            "id": "q5",
            "prompt": "Each of 24 classes fills a 40 liter tank. How many liters do they use in all?",
            "answers": [
              "960"
            ],
            "hint": "40 × 24는 4 × 24를 먼저 구하면 쉬워."
          }
        ],
        "coach": "1번과 4번은 몇 번 반복할지 미리 모르고 하나씩 해 보며 찾는 문제예요. while이 하는 일과 같아요. 1번에서 40 ÷ 15를 하려고 하면 '세 번째 양동이를 붓고 나면 얼마지?'라고 물어보세요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Repeat While True",
        "goal": "조건이 True인 동안 반복하기",
        "explain": "A while loop repeats its lines as long as the rule is True. Python checks the rule before every round.",
        "example": "n = 1\nwhile n <= 3:\n    print(n)\n    n += 1",
        "predicts": [
          {
            "code": "n = 1\nwhile n < 3:\n    n += 1\nprint(n)",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 n이 5에서 시작해. 반복 안쪽이 몇 번 실행될까? 마지막에 보이는 수를 써 봐.",
          "code": "n = 5\nwhile n < 3:\n    n += 1\nprint(n)",
          "inputs": [],
          "expected": "5",
          "hints": [
            "처음부터 5 < 3인지 확인해 봐.",
            "False라서 안쪽 줄은 한 번도 실행되지 않아."
          ],
          "solution": "5"
        },
        "coach": "엔트리의 '~이 될 때까지 반복하기'와는 조건이 반대예요. while은 조건이 True인 동안 반복해요. 조건을 먼저 확인하기 때문에, 처음부터 False면 한 번도 반복하지 않아요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Fill to the Goal",
        "goal": "목표에 닿을 때까지 붓기 · 목표를 넘을 수도 있어",
        "explain": "Keep adding while the water is less than the goal. The loop stops after the water reaches or passes the goal.",
        "example": "water = 0\nwhile water < 40:\n    water += 15\nprint(water)",
        "predicts": [
          {
            "code": "water = 10\nwhile water < 40:\n    water += 15\nprint(water)",
            "inputs": [],
            "expected": "40"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 25L씩 부어. 40에서 딱 멈출까?",
          "code": "water = 0\nwhile water < 40:\n    water += 25\nprint(water)",
          "inputs": [],
          "expected": "50",
          "hints": [
            "25 다음에는 얼마가 될까?",
            "50이 되어서야 조건이 False가 돼. 40을 넘고 멈춰."
          ],
          "solution": "50"
        },
        "coach": "예제의 45는 수학 2번의 넘친 양과 이어져요. 조건을 확인하는 때는 부은 다음이라는 점을 짚어 주세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Count Down",
        "goal": "-=로 줄이면서 멈추기",
        "explain": "fuel -= 4 takes 4 away from fuel. It is a short way to write fuel = fuel - 4.",
        "example": "fuel = 8\nwhile fuel > 0:\n    fuel -= 4\nprint(fuel)",
        "predicts": [
          {
            "code": "fuel = 12\nwhile fuel > 0:\n    fuel -= 4\nprint(fuel)",
            "inputs": [],
            "expected": "0"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 4보다 클 때만 3씩 줄여. 어디서 멈출까?",
          "code": "fuel = 10\nwhile fuel > 4:\n    fuel -= 3\nprint(fuel)",
          "inputs": [],
          "expected": "4",
          "hints": [
            "10에서 3씩 줄면서 매번 4보다 큰지 확인해.",
            "10, 7, 4야. 4 > 4는 False라서 4에서 멈춰."
          ],
          "solution": "4"
        },
        "coach": "-=는 Unit 5의 +=와 짝이에요. 모든 답이 0 이상이 되도록 숫자를 골랐어요.",
        "block": "[fuel] 에 (-4) 만큼 더하기"
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Stop with break",
        "goal": "break를 만나면 반복을 바로 멈추기 · 줄마다 하나씩 써 줘",
        "explain": "break stops a loop right away. Python jumps to the first line after the loop.",
        "example": "for x in [3, 7, 12, 5]:\n    if x > 10:\n        break\n    print(x)",
        "predicts": [
          {
            "code": "for x in [8, 15, 2]:\n    if x > 10:\n        break\n    print(x)",
            "inputs": [],
            "expected": "8"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 10보다 큰 수가 없어. 무엇이 나올까?",
          "code": "for x in [2, 4, 6]:\n    if x > 10:\n        break\n    print(x)",
          "inputs": [],
          "expected": "2\n4\n6",
          "hints": [
            "break가 실행되는 순간이 있는지 찾아봐.",
            "break가 한 번도 실행되지 않아서 셋 다 나와."
          ],
          "solution": "2\n4\n6"
        },
        "coach": "예측에서 2까지 나온다고 했다면, 15를 만나는 순간 반복 전체가 끝나서 뒤의 2는 확인하지도 않는다는 걸 보여 주세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Before or After?",
        "goal": "break가 print보다 앞인지 뒤인지 보기",
        "explain": "The order of lines matters. If print comes before break, the number is shown first and then the loop stops.",
        "example": "for n in range(1, 10):\n    print(n)\n    if n == 3:\n        break",
        "predicts": [
          {
            "code": "for n in range(1, 10):\n    print(n)\n    if n == 2:\n        break",
            "inputs": [],
            "expected": "1\n2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 확인이 print보다 먼저야. 무엇이 나올까?",
          "code": "for n in range(1, 10):\n    if n == 2:\n        break\n    print(n)",
          "inputs": [],
          "expected": "1",
          "hints": [
            "n이 2일 때 print 전에 멈출까, 뒤에 멈출까?",
            "확인이 먼저라서 2는 보여 주기 전에 멈춰. 1만 나와."
          ],
          "solution": "1"
        },
        "coach": "range(1, 10)은 9까지 갈 수 있지만 break가 먼저 끝내요. 예측과 도전의 출력이 한 줄 차이 나는 이유를 줄 순서로 설명해 보게 해 주세요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Double Until Big",
        "goal": "두 배씩 커지면서 몇 번 반복했는지 세기",
        "intro": "n은 지금 수, steps는 반복한 횟수야. 반복할 때마다 while 줄에서 조건을 다시 확인해. 비교 상자에는 True나 False를 써 줘.",
        "code": "n = 1\nsteps = 0\nwhile n < 4:\n    n = n * 2\n    steps += 1\nprint(steps)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "n": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "n": "1",
              "steps": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "1",
              "steps": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "n": "2",
              "steps": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "n": "2",
              "steps": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "2",
              "steps": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "n": "4",
              "steps": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "n": "4",
              "steps": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "4",
              "steps": "2",
              "4 < 4": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "n": "4",
              "steps": "2"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "목표를 10으로 바꿨어. 몇 번 만에 멈출까?",
          "code": "n = 1\nsteps = 0\nwhile n < 10:\n    n = n * 2\n    steps += 1\nprint(steps)",
          "inputs": [],
          "expected": "4",
          "hints": [
            "1, 2, 4, 8, … 다음은 몇이지?",
            "16이 되어서야 멈춰. 두 배를 네 번 했어."
          ],
          "solution": "4"
        },
        "coach": "수학 4번(두 배씩 자라는 식물)과 같은 흐름이에요. 마지막 단계에서 4 < 4가 False가 되어 반복이 끝나는 순간을 물어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "The Emergency Valve",
        "goal": "while 안에서 break로 먼저 멈추기",
        "intro": "n은 3씩 커져. 20보다 작으면 계속하지만, 9가 되면 비상 밸브(break)가 열려. 비교 상자에는 True나 False를 써 줘.",
        "code": "n = 3\nwhile n < 20:\n    if n == 9:\n        break\n    n += 3\nprint(n)",
        "inputs": [],
        "expected": "9",
        "trace": [
          {
            "line": 1,
            "vars": {
              "n": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "n": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "n": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "n": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "n": "9"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "n": "9"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "9",
              "9 == 9": "True"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "n": "9"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "n": "9"
            },
            "output": "9",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "밸브가 10에서 열리게 바꿨어. 이번에는 어디서 멈출까?",
          "code": "n = 3\nwhile n < 20:\n    if n == 10:\n        break\n    n += 3\nprint(n)",
          "inputs": [],
          "expected": "21",
          "hints": [
            "3씩 커지면 10을 만날 수 있을까?",
            "3, 6, 9, …로는 10이 안 나와. 20 이상이 되는 21에서 while이 멈춰."
          ],
          "solution": "21"
        },
        "coach": "L4의 while, L6의 break, Unit 3의 if를 연결해요. break 줄 다음에 n += 3을 건너뛰고 바로 print로 가는 순간을 봐 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Tank",
        "goal": "빠진 기호를 고치고, while 한 줄을 직접 써 보기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Missing Mark",
            "guide": "실행하면 SyntaxError가 나. 에러가 가리키는 줄의 끝을 잘 봐.",
            "code": "n = 1\nwhile n < 10\n    n += 3\nprint(n)",
            "inputs": [],
            "expected": "10",
            "hints": [
              "if나 for 줄 끝에는 늘 어떤 기호가 붙었지?",
              "while n < 10 뒤에 쌍점(:)을 붙여."
            ],
            "solution": "n = 1\nwhile n < 10:\n    n += 3\nprint(n)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Fill to 20",
            "guide": "물을 5L씩 부어서 20L가 되면 멈추게 하려고 해. 빈칸(___) 줄에 while 한 줄을 직접 써 봐. 빈칸을 먼저 채우고 실행해.",
            "code": "n = 5\n___\n    n += 5\nprint(n)",
            "inputs": [],
            "expected": "20",
            "hints": [
              "n이 20보다 작은 동안 계속 부어야 해.",
              "while ___ < ___: 모양이야. 끝의 쌍점도 잊지 마."
            ],
            "solution": "n = 5\nwhile n < 20:\n    n += 5\nprint(n)"
          }
        ],
        "celebrate": "물탱크 완성! 몇 번 부어야 할지 몰라도 while이 목표까지 반복해 주고, break가 비상 밸브가 되어 줘.",
        "coach": "a는 실제로 SyntaxError가 나요. b는 빈칸을 그대로 두고 실행하면 IndentationError가 나요. 빈칸을 먼저 채우라고 안내했어요."
      }
    ]
  },
  {
    "id": "unit19",
    "number": 19,
    "title": "Dice Scoreboard",
    "titleKo": "주사위 기록판",
    "subject": "Math & Data",
    "concepts": [
      "a ready scoreboard",
      "counts[x] += 1",
      "counting a list",
      "checking with in",
      "starting a new count"
    ],
    "theme": {
      "main": "#5a2a00",
      "accent": "#ffe08a",
      "soft": "#7a3d10"
    },
    "words": {
      "brand": [
        "brand new means completely new",
        "brand new로 쓰여 아주 새로운"
      ],
      "came": [
        "came up means appeared, past form of come",
        "나왔다, come의 과거형"
      ],
      "exist": [
        "to be real or to be there",
        "있다, 존재하다"
      ],
      "hard": [
        "not easy",
        "어려운"
      ],
      "might": [
        "could possibly",
        "~일지도 모른다"
      ],
      "overwrite": [
        "to write over old information so it is lost",
        "덮어쓰다"
      ],
      "r": [
        "the name for the number we just rolled",
        "방금 굴린 눈을 담는 변수"
      ],
      "score": [
        "the number of points or marks you have",
        "점수, 기록"
      ],
      "someone": [
        "a person, but we do not say who",
        "누군가"
      ],
      "twelve": [
        "the number 12",
        "열둘, 12"
      ],
      "yet": [
        "up to now",
        "아직"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Loops and Labels",
        "goal": "while 결과, 딕셔너리 값 바꾸기, 시드로 주사위 굴리기",
        "items": [
          {
            "kind": "predict",
            "from": "unit18",
            "code": "n = 1\nwhile n < 10:\n    n = n * 2\nprint(n)",
            "inputs": [],
            "expected": "16"
          },
          {
            "kind": "predict",
            "from": "unit16",
            "code": "speed = {\"cat\": 30}\nspeed[\"cat\"] = 35\nprint(speed[\"cat\"])",
            "inputs": [],
            "expected": "35"
          },
          {
            "kind": "order",
            "from": "unit8",
            "prompt": "시드 37로 주사위를 한 번 굴려서 6이 나오게 해 봐. 세 줄 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "import random",
                "indent": 0
              },
              {
                "text": "random.seed(37)",
                "indent": 0
              },
              {
                "text": "print(random.randint(1, 6))",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "6"
          }
        ],
        "coach": "세 번째 문제는 Unit 8에서 본 시드 37의 첫 눈 6이에요. 오늘은 여러 번 굴린 눈을 딕셔너리 기록판에 세어요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Dice Scoreboard",
        "goal": "숫자별로 몇 번 나왔는지 한 기록판에 모으는 방법 찾기",
        "paragraphs": [
          "Your camp group plays a dice game every night. After each roll, someone writes the number on a scoreboard. On the first night, you roll 12 times. Which number came up the most? Looking at a long line of numbers is hard, so you need a better way to keep score.",
          "You could make six boxes, one for each number on the die. But a dictionary can hold all six counts at once. The label is the number on the die, and the value is how many times it came up. Each time you roll, you add one to the box with that label.",
          "What if a number has not come up yet? On a new scoreboard, its box might not even exist. Before you add one, you can check whether the label is there. If it is, add one. If it is not, start its count at 1. Then the scoreboard is ready for any number."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to count each number on a die",
            "How to build a scoreboard out of wood",
            "How to sleep at camp"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "12",
            "note": "첫날 밤 주사위를 굴린 횟수"
          },
          null,
          {
            "number": "1",
            "note": "처음 나온 눈의 기록을 시작하는 수"
          }
        ],
        "keySentences": [
          "Which number came up the most?",
          "The label is the number on the die, and the value is how many times it came up.",
          "Before you add one, you can check whether the label is there."
        ],
        "keyReasons": [
          "이 글이 풀려는 질문이야. 길게 늘어선 숫자만 봐서는 알기 어려워.",
          "Unit 16의 이름표와 값을 주사위에 맞게 다시 정해 줘. 이름표는 눈, 값은 나온 횟수야.",
          "아직 없는 이름표에 1을 더하면 KeyError가 나. 그래서 먼저 확인해야 해."
        ],
        "coach": "캠프 주사위 게임은 가상 설정이에요. 12번 굴린 기록은 미션 b에서 시드 1로 실제로 굴려 확인해요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Many Rolls",
        "goal": "굴린 횟수와 눈별 횟수 계산하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "Your group rolls a die 12 times each night for 7 nights. How many rolls is that?",
            "answers": [
              "84"
            ],
            "hint": "하루에 몇 번인지와 며칠인지를 곱해 봐. 10번과 2번으로 나눠도 돼."
          },
          {
            "id": "q2",
            "prompt": "In those 84 rolls, the 4 came up 18 times and the 6 came up 11 times. How many more times did the 4 come up?",
            "answers": [
              "7"
            ],
            "hint": "두 횟수의 차이를 구해."
          },
          {
            "id": "q3",
            "prompt": "Imagine all six numbers came up equally often in 84 rolls. How many times would each number come up?",
            "answers": [
              "14"
            ],
            "hint": "84를 여섯 묶음으로 똑같이 나눠 봐. 60과 24로 나누면 쉬워."
          },
          {
            "id": "q4",
            "prompt": "Another group rolls 600 times. If all six numbers came up equally often, how many times would the 6 come up?",
            "answers": [
              "100"
            ],
            "hint": "600을 여섯 묶음으로 나눠."
          },
          {
            "id": "q5",
            "prompt": "On the first night, the six numbers came up 3, 2, 1, 4, 1 and 1 times. What is the difference between the most and the fewest?",
            "answers": [
              "3"
            ],
            "hint": "가장 큰 수와 가장 작은 수를 찾아서 빼."
          }
        ],
        "coach": "3번과 4번은 '모두 똑같이 나왔다면'이라는 가정이에요. 실제로는 Unit 8처럼 꼭 똑같이 나뉘지 않아요. 5번의 횟수는 미션 b의 실제 기록과 같아요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Add One to a Box",
        "goal": "미리 만든 기록판의 한 칸에 1 더하기",
        "explain": "Make a scoreboard with every label set to 0. Then counts[6] += 1 adds one to the box for 6.",
        "example": "counts = {1: 0, 2: 0}\ncounts[1] += 1\nprint(counts[1])",
        "predicts": [
          {
            "code": "counts = {1: 0, 6: 0}\ncounts[6] += 1\ncounts[6] += 1\nprint(counts[6])",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "6 상자에만 1을 더했어. 1 상자는 몇일까?",
          "code": "counts = {1: 0, 6: 0}\ncounts[6] += 1\nprint(counts[1])",
          "inputs": [],
          "expected": "0",
          "hints": [
            "1을 더한 상자는 어느 이름표지?",
            "1 상자는 건드리지 않아서 처음 값 0 그대로야."
          ],
          "solution": "0"
        },
        "coach": "Unit 16의 값 바꾸기와 Unit 5의 +=를 합친 거예요. 이름표가 숫자라서 따옴표가 없어요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Count a List",
        "goal": "리스트를 돌면서 나온 눈마다 1 더하기",
        "explain": "Loop over the rolls. Each roll r is a label, so counts[r] += 1 adds one to that number's box.",
        "example": "counts = {1: 0, 2: 0}\nfor r in [1, 2, 1]:\n    counts[r] += 1",
        "predicts": [
          {
            "code": "counts = {1: 0, 2: 0}\nfor r in [1, 2, 1]:\n    counts[r] += 1\nprint(counts[1])",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "두 상자를 더하면 몇일까? 이 수는 무엇을 뜻할까?",
          "code": "counts = {1: 0, 2: 0}\nfor r in [1, 2, 1]:\n    counts[r] += 1\nprint(counts[1] + counts[2])",
          "inputs": [],
          "expected": "3",
          "hints": [
            "1 상자는 2, 2 상자는 몇이지?",
            "2 + 1 = 3이야. 굴린 횟수와 같아."
          ],
          "solution": "3"
        },
        "coach": "r에 들어간 눈이 곧 이름표예요. 모든 상자를 더하면 굴린 횟수가 된다는 걸 도전에서 발견하게 해 주세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Is It on the Board?",
        "goal": "in으로 이름표가 있는지 확인하기 · True 또는 False로 써 줘",
        "explain": "Use in to check if a label is already on the scoreboard. It checks the labels, not the counts.",
        "example": "counts = {6: 2}\nprint(6 in counts)",
        "predicts": [
          {
            "code": "counts = {6: 2}\nprint(4 in counts)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "6 상자의 값이 0이야. 그래도 6은 기록판에 있을까?",
          "code": "counts = {6: 0}\nprint(6 in counts)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "in은 값이 아니라 이름표를 봐.",
            "이름표 6이 있으니까 True야. 값이 0이어도 상관없어."
          ],
          "solution": "True"
        },
        "coach": "Unit 16 L6과 같아요. 값이 0인 것과 이름표가 없는 것은 다르다는 점이 L9에서 중요해요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "A Brand-New Label",
        "goal": "빈 기록판에 처음 나온 눈 적기",
        "explain": "An empty scoreboard has no labels. To start a new count, use = 1 instead of += 1.",
        "example": "counts = {}\ncounts[6] = 1\nprint(counts[6])",
        "predicts": [
          {
            "code": "counts = {}\nx = 6\ncounts[x] = 1\nprint(counts[6])",
            "inputs": [],
            "expected": "1"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "빈 기록판에 4를 처음 적었어. 이름표는 몇 개일까?",
          "code": "counts = {}\ncounts[4] = 1\nprint(len(counts))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "처음에는 이름표가 0개였어.",
            "4 하나가 생겼으니 1이야."
          ],
          "solution": "1"
        },
        "coach": "빈 기록판에서 counts[6] += 1을 하면 아직 없는 이름표라 KeyError가 나요. 그래서 처음에는 = 1로 시작해요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Add Only If It Is There",
        "goal": "이름표가 있을 때만 1 더하기",
        "explain": "Check with in first. If the label is there, add one. If it is not, Python skips the line inside the if.",
        "example": "counts = {6: 1}\nif 6 in counts:\n    counts[6] += 1\nprint(counts[6])",
        "predicts": [
          {
            "code": "counts = {6: 1, 4: 3}\nif 4 in counts:\n    counts[4] += 1\nprint(counts[4])",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "4는 기록판에 없어. 마지막에 이름표는 몇 개일까?",
          "code": "counts = {6: 1}\nif 4 in counts:\n    counts[4] += 1\nprint(len(counts))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "4 in counts가 True일까, False일까?",
            "False라서 안쪽 줄을 건너뛰어. 이름표는 6 하나뿐이야."
          ],
          "solution": "1"
        },
        "coach": "L5의 in과 L3의 += 1을 if로 묶었어요. L9에서는 else로 '없으면 1로 시작'까지 이어져요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Count the Sixes",
        "goal": "미리 만든 기록판으로 눈 세기",
        "intro": "r은 이번에 나온 눈이야. counts는 기록판이라 통째로 예측하지 않아. r이 바뀔 때와 마지막 ans만 예측해 봐.",
        "code": "counts = {1: 0, 6: 0}\nfor r in [6, 1, 6]:\n    counts[r] += 1\nans = counts[6]\nprint(ans)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "counts": "{1: 0, 6: 0}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{1: 0, 6: 0}",
              "r": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "counts": "{1: 0, 6: 1}",
              "r": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{1: 0, 6: 1}",
              "r": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "counts": "{1: 1, 6: 1}",
              "r": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{1: 1, 6: 1}",
              "r": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "counts": "{1: 1, 6: 2}",
              "r": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "counts": "{1: 1, 6: 2}",
              "r": "6",
              "ans": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "counts": "{1: 1, 6: 2}",
              "r": "6",
              "ans": "2"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "기록이 6, 6, 6, 1이면 ans는?",
          "code": "counts = {1: 0, 6: 0}\nfor r in [6, 6, 6, 1]:\n    counts[r] += 1\nans = counts[6]\nprint(ans)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "6이 몇 번 나왔는지 세어 봐.",
            "6은 세 번이야."
          ],
          "solution": "3"
        },
        "coach": "L4의 리스트 세기와 Unit 16의 값 꺼내기를 연결해요. 기록판이 바뀌는 줄은 예측하지 않고 눈 r과 결과 ans만 물어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "A Brand-New Scoreboard",
        "goal": "처음 나온 눈은 1로 시작하고, 다시 나오면 1 더하기",
        "intro": "빈 기록판에서 시작해. x가 기록판에 있으면 1을 더하고, 없으면 1로 새로 적어. x가 바뀔 때와 ans만 예측해 봐.",
        "code": "counts = {}\nfor x in [4, 2, 4]:\n    if x in counts:\n        counts[x] += 1\n    else:\n        counts[x] = 1\nans = counts[4]\nprint(ans)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "counts": "{}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{}",
              "x": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "counts": "{}",
              "x": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "counts": "{4: 1}",
              "x": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{4: 1}",
              "x": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "counts": "{4: 1}",
              "x": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "counts": "{4: 1, 2: 1}",
              "x": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{4: 1, 2: 1}",
              "x": "4"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "counts": "{4: 1, 2: 1}",
              "x": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "counts": "{4: 2, 2: 1}",
              "x": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "counts": "{4: 2, 2: 1}",
              "x": "4",
              "ans": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "counts": "{4: 2, 2: 1}",
              "x": "4",
              "ans": "2"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "기록이 4, 2, 4, 2면 2는 몇 번일까?",
          "code": "counts = {}\nfor x in [4, 2, 4, 2]:\n    if x in counts:\n        counts[x] += 1\n    else:\n        counts[x] = 1\nans = counts[2]\nprint(ans)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "2가 처음 나올 때는 1로 시작해.",
            "두 번째 2에서 1을 더해서 2야."
          ],
          "solution": "2"
        },
        "coach": "L6의 새 이름표, L7의 있을 때만 더하기, Unit 3의 else를 연결해요. 처음 4와 2는 else로, 두 번째 4는 if로 가는 걸 보여 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Scoreboard",
        "goal": "덮어쓰는 버그를 고치고, 세는 한 줄을 직접 써 보기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Stop Overwriting",
            "guide": "2는 세 번 나왔는데 기록판에는 1이라고 나와. 에러는 없어. 세는 줄을 살펴봐.",
            "code": "counts = {2: 0, 3: 0}\nfor r in [2, 3, 2, 2]:\n    counts[r] = 1\nprint(counts[2])",
            "inputs": [],
            "expected": "3",
            "hints": [
              "= 1은 '1로 정하기', += 1은 '1 더하기'야.",
              "counts[r] = 1을 counts[r] += 1로 고쳐."
            ],
            "solution": "counts = {2: 0, 3: 0}\nfor r in [2, 3, 2, 2]:\n    counts[r] += 1\nprint(counts[2])"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Twelve Rolls",
            "guide": "시드 1로 주사위를 12번 굴려서 기록판에 세려고 해. 빈칸(___) 줄에 눈 r의 상자에 1을 더하는 한 줄을 직접 써 봐. 4는 몇 번 나왔을까? 빈칸을 먼저 채우고 실행해.",
            "code": "import random\nrandom.seed(1)\ncounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}\nfor i in range(12):\n    r = random.randint(1, 6)\n    ___\nprint(counts[4])",
            "inputs": [],
            "expected": "4",
            "hints": [
              "나온 눈 r이 곧 이름표야. L4에서 쓴 모양을 떠올려 봐.",
              "counts[___] += ___ 모양이야."
            ],
            "solution": "import random\nrandom.seed(1)\ncounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}\nfor i in range(12):\n    r = random.randint(1, 6)\n    counts[r] += 1\nprint(counts[4])"
          }
        ],
        "celebrate": "기록판 완성! 시드 1로 12번 굴렸더니 4가 4번으로 가장 많이 나왔어. 숫자 하나하나를 보지 않아도 기록판이 알려 줘.",
        "coach": "a는 에러 없이 1만 나오는 버그예요. b의 시드 1 기록은 1이 3번, 2가 2번, 3이 1번, 4가 4번, 5가 1번, 6이 1번이에요. 수학 5번과 같아요. 성공한 뒤 print(counts[1])로 바꿔 다른 눈도 확인해 보게 해 주세요."
      }
    ]
  },
  {
    "id": "unit20",
    "number": 20,
    "title": "Hailstone Lab",
    "titleKo": "우박수 실험실",
    "subject": "Math Experiment",
    "concepts": [
      "even or odd with %",
      "the even rule",
      "the odd rule",
      "one step with if",
      "repeat until 1"
    ],
    "theme": {
      "main": "#2f2f2f",
      "accent": "#9fe8ff",
      "soft": "#4a4a4a"
    },
    "words": {
      "arrow": [
        "a mark that points from one thing to the next",
        "화살표"
      ],
      "cloud": [
        "a white or gray shape in the sky made of water",
        "구름"
      ],
      "explorer": [
        "a person who looks for new things to learn",
        "탐험가"
      ],
      "fallen": [
        "dropped down, a form of fall",
        "떨어진"
      ],
      "guess": [
        "an answer you give when you are not sure",
        "추측, 짐작"
      ],
      "hail": [
        "small balls of ice that fall from the sky",
        "우박"
      ],
      "hailstone": [
        "one small ball of hail",
        "우박 한 알"
      ],
      "huge": [
        "very, very big",
        "엄청나게 큰"
      ],
      "ice": [
        "frozen water",
        "얼음"
      ],
      "mathematician": [
        "a person who studies math",
        "수학자"
      ],
      "n": [
        "the name for the number we are working on",
        "지금 다루는 수를 담는 변수"
      ],
      "nobody": [
        "no person",
        "아무도 ~ 않다"
      ],
      "odd": [
        "not able to be split into two equal whole numbers, like 3 or 7",
        "홀수의"
      ],
      "prove": [
        "to show that something is always true",
        "증명하다"
      ],
      "proved": [
        "showed that something is always true",
        "증명했다"
      ],
      "seven": [
        "the number 7",
        "일곱, 7"
      ],
      "solve": [
        "to find the answer",
        "풀다, 해결하다"
      ],
      "solved": [
        "found the answer",
        "풀린, 해결된"
      ],
      "until": [
        "up to the time when",
        "~할 때까지"
      ],
      "yet": [
        "up to now",
        "아직"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Count, Return, Repeat",
        "goal": "기록판 세기, 돌려받은 값, while 반복 떠올리기",
        "items": [
          {
            "kind": "predict",
            "from": "unit19",
            "code": "counts = {4: 0}\nfor r in [4, 4]:\n    counts[r] += 1\nprint(counts[4])",
            "inputs": [],
            "expected": "2"
          },
          {
            "kind": "predict",
            "from": "unit11",
            "code": "def half(n):\n    return n // 2\nprint(half(10))",
            "inputs": [],
            "expected": "5"
          },
          {
            "kind": "order",
            "from": "unit18",
            "prompt": "1에서 시작해서 두 배씩 키워 8이 나오게 해 봐. 반복할 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "n = 1",
                "indent": 0
              },
              {
                "text": "while n < 8:",
                "indent": 0
              },
              {
                "text": "n = n * 2",
                "indent": 1
              },
              {
                "text": "print(n)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "8"
          }
        ],
        "coach": "두 번째 문제의 // 2가 오늘 짝수 규칙이에요. 세 번째 문제의 while이 '1이 될 때까지'로 이어져요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Hailstone Numbers",
        "goal": "짝수와 홀수 규칙을 찾고, 아직 아무도 증명하지 못한 문제라는 점 알아보기",
        "paragraphs": [
          "Pick any whole number. If it is even, cut it in half. If it is odd, multiply it by 3 and add 1. Then repeat with the new number. Start with 6 and you get 3, 10, 5, 16, 8, 4, 2 and 1. The numbers go up and down like hail in a storm.",
          "Numbers like these are called hailstone numbers. Mathematicians have used computers to test a huge number of starting numbers. Every one of them has fallen all the way down to 1. But nobody has proved that this happens for every number. It is still one of the great puzzles in math.",
          "You can be a math explorer too. Python can follow the rule for you and count the steps. A while loop keeps going until the number reaches 1. Which start number takes more steps, 6 or 7? Make a guess first. Then let the computer check, and see if your guess was right."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to make ice",
            "A number puzzle that nobody has solved yet",
            "How to draw clouds"
          ],
          "answer": 1
        },
        "numberNotes": [
          {
            "number": "16",
            "note": "6에서 시작했을 때 가장 높이 올라간 수"
          },
          null,
          {
            "number": "7",
            "note": "6과 단계 수를 비교해 볼 시작 수"
          }
        ],
        "keySentences": [
          "If it is odd, multiply it by 3 and add 1.",
          "But nobody has proved that this happens for every number.",
          "A while loop keeps going until the number reaches 1."
        ],
        "keyReasons": [
          "짝수 규칙과 함께 이 실험의 두 규칙 중 하나야. 홀수일 때 수가 커지는 이유가 여기 있어.",
          "컴퓨터로 아주 많이 확인했지만 모든 수에 대해서는 아직 아무도 몰라. 그래서 수학의 큰 수수께끼야.",
          "몇 번 반복할지 모르니까 Unit 18의 while을 써. 조건은 '1보다 큰 동안'이야."
        ],
        "coach": "콜라츠 추측(우박수 문제)이라고 불러요. 컴퓨터로 아주 큰 수까지 확인했지만 모든 자연수에 대한 증명은 아직 없는 미해결 문제예요. 6은 8단계, 7은 16단계 만에 1이 돼요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Follow the Hailstones",
        "goal": "규칙대로 손으로 따라가며 단계 세기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "Start with 6: 6, 3, 10, 5, 16, 8, 4, 2, 1. Each arrow from one number to the next is one step. How many steps does it take to reach 1?",
            "answers": [
              "8"
            ],
            "hint": "숫자 사이의 화살표를 세. 숫자 개수보다 하나 적어."
          },
          {
            "id": "q2",
            "prompt": "Start with 5. How many steps does it take to reach 1?",
            "answers": [
              "5"
            ],
            "hint": "5는 홀수라서 3배 하고 1을 더해. 그다음부터는 계속 짝수야."
          },
          {
            "id": "q3",
            "prompt": "Start with 12. How many steps does it take to reach 1?",
            "answers": [
              "9"
            ],
            "hint": "12 다음은 6이야. 6부터는 1번 문제와 같은 길이야."
          },
          {
            "id": "q4",
            "prompt": "Start with 7. The numbers go 7, 22, 11, 34, 17 and so on. What number comes right after 17?",
            "answers": [
              "52"
            ],
            "hint": "17은 짝수일까, 홀수일까?"
          },
          {
            "id": "q5",
            "prompt": "Start with 9: 9, 28, 14, 7, and then the same path as 7. What is the highest number on the way down to 1?",
            "answers": [
              "52"
            ],
            "hint": "7에서 시작한 길이 4번 문제에서 어디까지 올라갔는지 떠올려 봐."
          }
        ],
        "coach": "3번은 12 → 6에서 1번의 길과 합쳐져서 8 + 1 = 9단계예요. 5번은 9가 7의 길과 합쳐지는 걸 발견하면 칭찬해 주세요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Even or Odd?",
        "goal": "% 2로 짝수인지 확인하기 · True 또는 False로 써 줘",
        "explain": "n % 2 is the remainder when you divide n by 2. If it is 0, n is even.",
        "example": "n = 6\nprint(n % 2 == 0)",
        "predicts": [
          {
            "code": "n = 7\nprint(n % 2 == 0)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "10과 7을 2로 나눈 나머지를 함께 보여 줘. 무엇이 나올까?",
          "code": "print(10 % 2, 7 % 2)",
          "inputs": [],
          "expected": "0 1",
          "hints": [
            "짝수를 2로 나누면 나머지가 없어.",
            "10은 0, 7은 1이야."
          ],
          "solution": "0 1"
        },
        "coach": "Unit 1의 %와 Unit 3의 ==를 합쳐요. 나머지가 0이면 짝수, 1이면 홀수예요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "The Even Rule",
        "goal": "짝수는 반으로 줄이기",
        "explain": "For an even number, n // 2 cuts it in half. Put the answer back in n to use it next.",
        "example": "n = 6\nn = n // 2\nprint(n)",
        "predicts": [
          {
            "code": "n = 16\nn = n // 2\nn = n // 2\nprint(n)",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "홀수 5를 반으로 나누면 어떻게 될까?",
          "code": "n = 5\nprint(n // 2)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "//는 나머지를 버려.",
            "5 // 2는 2야. 그래서 홀수에는 다른 규칙이 필요해."
          ],
          "solution": "2"
        },
        "coach": "도전에서 2.5라고 했다면 //는 몫만 남긴다는 Unit 1 내용을 떠올려 주세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "The Odd Rule",
        "goal": "홀수는 3배 하고 1 더하기",
        "explain": "For an odd number, n * 3 + 1 makes it bigger. Python multiplies first, then adds.",
        "example": "n = 3\nn = n * 3 + 1\nprint(n)",
        "predicts": [
          {
            "code": "n = 5\nn = n * 3 + 1\nprint(n)",
            "inputs": [],
            "expected": "16"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "홀수 7에 홀수 규칙을 쓰면 짝수가 될까?",
          "code": "n = 7\nn = n * 3 + 1\nprint(n % 2 == 0)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "7 × 3 + 1부터 구해 봐.",
            "22는 짝수라서 True야."
          ],
          "solution": "True"
        },
        "coach": "홀수 × 3은 홀수, 거기에 1을 더하면 짝수예요. 그래서 홀수 규칙 다음에는 늘 짝수 규칙이 와요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Only If Even",
        "goal": "짝수일 때만 반으로 줄이기",
        "explain": "Use if to check the remainder first. The even rule runs only when n % 2 == 0 is True.",
        "example": "n = 10\nif n % 2 == 0:\n    n = n // 2\nprint(n)",
        "predicts": [
          {
            "code": "n = 8\nif n % 2 == 0:\n    n = n // 2\nprint(n)",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 n이 7이야. 무엇이 나올까?",
          "code": "n = 7\nif n % 2 == 0:\n    n = n // 2\nprint(n)",
          "inputs": [],
          "expected": "7",
          "hints": [
            "7 % 2 == 0이 True일까?",
            "False라서 안쪽 줄을 건너뛰어. 7 그대로야."
          ],
          "solution": "7"
        },
        "coach": "L3의 짝수 확인과 L4의 짝수 규칙을 if로 묶었어요. 홀수 규칙은 L9에서 else로 붙어요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Down to 1",
        "goal": "1이 될 때까지 반으로 줄이기",
        "explain": "while n > 1 keeps going until n reaches 1. Each round uses the even rule.",
        "example": "n = 8\nwhile n > 1:\n    n = n // 2\nprint(n)",
        "predicts": [
          {
            "code": "n = 16\nwhile n > 1:\n    n = n // 2\nprint(n)",
            "inputs": [],
            "expected": "1"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 5보다 클 때만 반으로 줄여. 어디서 멈출까?",
          "code": "n = 20\nwhile n > 5:\n    n = n // 2\nprint(n)",
          "inputs": [],
          "expected": "5",
          "hints": [
            "20 다음에는 10이야.",
            "10, 5가 되면 5 > 5는 False라서 5에서 멈춰."
          ],
          "solution": "5"
        },
        "coach": "예측처럼 1까지 반복하면 마지막 수는 늘 1이에요. 그래서 미션에서는 마지막 수 대신 단계 수를 세요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Count the Steps",
        "goal": "1이 될 때까지 몇 단계인지 세기",
        "intro": "n은 지금 수, steps는 지금까지의 단계 수야. 반복할 때마다 while 줄에서 n > 1인지 다시 확인해. 비교 상자에는 True나 False를 써 줘.",
        "code": "n = 4\nsteps = 0\nwhile n > 1:\n    n = n // 2\n    steps += 1\nprint(steps)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "n": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "n": "4",
              "steps": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "4",
              "steps": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "n": "2",
              "steps": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "n": "2",
              "steps": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "2",
              "steps": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "n": "1",
              "steps": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "n": "1",
              "steps": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "1",
              "steps": "2",
              "1 > 1": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "n": "1",
              "steps": "2"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "16에서 시작하면 몇 단계일까?",
          "code": "n = 16\nsteps = 0\nwhile n > 1:\n    n = n // 2\n    steps += 1\nprint(steps)",
          "inputs": [],
          "expected": "4",
          "hints": [
            "16, 8, 4, … 다음은?",
            "16 → 8 → 4 → 2 → 1, 화살표가 네 개야."
          ],
          "solution": "4"
        },
        "coach": "L7의 while과 Unit 18의 횟수 세기를 연결해요. 마지막에 1 > 1이 False가 되어 멈추는 순간을 물어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Up and Down",
        "goal": "짝·홀 규칙으로 두 걸음 따라가기",
        "intro": "3에서 시작해서 규칙을 두 번 써. 홀수면 else로 가서 커지고, 짝수면 반으로 줄어. 비교 상자에는 True나 False를 써 줘.",
        "code": "n = 3\nfor i in range(2):\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = n * 3 + 1\nprint(n)",
        "inputs": [],
        "expected": "5",
        "trace": [
          {
            "line": 1,
            "vars": {
              "n": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "n": "3",
              "i": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "3",
              "i": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "n": "10",
              "i": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "n": "10",
              "i": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "n": "10",
              "i": "1",
              "10 % 2 == 0": "True"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "n": "5",
              "i": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 7,
            "vars": {
              "n": "5",
              "i": "1"
            },
            "output": "5",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "세 걸음을 가면 n은 몇이 될까?",
          "code": "n = 3\nfor i in range(3):\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = n * 3 + 1\nprint(n)",
          "inputs": [],
          "expected": "16",
          "hints": [
            "3 → 10 → 5 다음은?",
            "5는 홀수라서 16이 돼."
          ],
          "solution": "16"
        },
        "coach": "L6의 if에 Unit 3의 else를 붙여 두 규칙을 합쳐요. 3이 10이 되는 순간, 10이 짝수인지 확인하는 순간, 5가 되는 순간을 물어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Hailstone Machine",
        "goal": "같은지 묻는 기호를 고치고, while 한 줄을 써서 7의 단계 세기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Ask, Do Not Set",
            "guide": "6에서 1까지 몇 단계인지 세는 기계인데 SyntaxError가 나. 에러가 가리키는 줄을 L3의 코드와 비교해 봐.",
            "code": "n = 6\nsteps = 0\nwhile n > 1:\n    if n % 2 = 0:\n        n = n // 2\n    else:\n        n = n * 3 + 1\n    steps += 1\nprint(steps)",
            "inputs": [],
            "expected": "8",
            "hints": [
              "= 하나는 상자에 넣는 기호야. 같은지 물을 때는 무엇을 썼지?",
              "n % 2 = 0을 n % 2 == 0으로 고쳐."
            ],
            "solution": "n = 6\nsteps = 0\nwhile n > 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = n * 3 + 1\n    steps += 1\nprint(steps)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Try Seven",
            "guide": "이번에는 7에서 시작해. 빈칸(___) 줄에 '1보다 큰 동안 반복'하는 while 한 줄을 직접 써 봐. 6은 8단계였어. 7은 더 많을까, 적을까? 먼저 생각해 보고, 빈칸을 채운 뒤 실행해.",
            "code": "n = 7\nsteps = 0\n___\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = n * 3 + 1\n    steps += 1\nprint(steps)",
            "inputs": [],
            "expected": "16",
            "hints": [
              "n이 1이 될 때까지 계속해야 해. L7의 조건을 떠올려 봐.",
              "while ___ > ___: 모양이야. 끝의 쌍점도 잊지 마."
            ],
            "solution": "n = 7\nsteps = 0\nwhile n > 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = n * 3 + 1\n    steps += 1\nprint(steps)"
          }
        ],
        "celebrate": "우박수 실험 성공! 6은 8단계, 7은 16단계였어. 더 실험하고 싶으면 n = 7을 100 이하의 다른 수로 바꿔서 몇 단계인지 예측하고 돌려 봐.",
        "coach": "a는 실제로 SyntaxError가 나요. b가 끝나면 시작 수를 바꿔 실험해 보게 해 주세요. 27은 111단계나 걸려서 아이들이 깜짝 놀라요. 큰 수를 넣어도 몇백 단계 안에 끝나지만, 시작 수는 100 이하로 안내했어요."
      }
    ]
  },
  {
    "id": "unit21",
    "number": 21,
    "title": "Deep-Sea Fishing",
    "titleKo": "심해 낚시 대작전",
    "subject": "Ocean & Math",
    "concepts": [
      "and: both rules",
      "or: one rule is enough",
      "a range with and",
      "choosing with or",
      "random catches"
    ],
    "theme": {
      "main": "#0b2f4a",
      "accent": "#6fe3d1",
      "soft": "#164a6e"
    },
    "words": {
      "bonus": [
        "extra points you get as a prize",
        "보너스, 추가 점수"
      ],
      "captain": [
        "the leader of a ship",
        "선장"
      ],
      "cast": [
        "to throw a fishing line into water",
        "(낚싯줄을) 던지다"
      ],
      "casts": [
        "throws of a fishing line",
        "낚싯줄 던지기(여러 번)"
      ],
      "catch": [
        "to get a fish or an animal",
        "잡다"
      ],
      "catches": [
        "gets a fish or an animal",
        "잡다"
      ],
      "caught": [
        "got a fish or an animal",
        "잡았다"
      ],
      "cheers": [
        "shouts happily",
        "환호하다"
      ],
      "cod": [
        "a big fish that lives in cold seas",
        "대구(물고기)"
      ],
      "crew": [
        "the people who work on a ship",
        "선원들"
      ],
      "rare": [
        "not seen very often",
        "드문, 희귀한"
      ],
      "sea": [
        "a very big area of salt water",
        "바다"
      ],
      "shark": [
        "a big fish with sharp teeth",
        "상어"
      ],
      "sharks": [
        "big fish with sharp teeth",
        "상어들"
      ],
      "tuna": [
        "a big fast fish that lives in the sea",
        "참치"
      ],
      "tunas": [
        "big fast sea fish",
        "참치들"
      ],
      "whale": [
        "the biggest animal in the sea",
        "고래"
      ],
      "whales": [
        "the biggest animals in the sea",
        "고래들"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Even, Count, Fill",
        "goal": "짝수 확인, 딕셔너리 값 더하기, while 순서 맞추기",
        "items": [
          {
            "kind": "predict",
            "from": "unit20",
            "code": "n = 10\nprint(n % 2 == 0)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "predict",
            "from": "unit19",
            "code": "counts = {\"red\": 0}\ncounts[\"red\"] += 1\nprint(counts[\"red\"])",
            "inputs": [],
            "expected": "1"
          },
          {
            "kind": "order",
            "from": "unit18",
            "prompt": "물이 40 이상이 될 때까지 15L씩 부어서 45가 나오게 해 봐. 붓는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "water = 0",
                "indent": 0
              },
              {
                "text": "while water < 40:",
                "indent": 0
              },
              {
                "text": "water += 15",
                "indent": 1
              },
              {
                "text": "print(water)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "45"
          }
        ],
        "coach": "첫 문제는 True/False로 답하는 비교예요. 오늘은 비교 두 개를 and, or로 묶어요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Fishing Machine",
        "goal": "두 규칙이 모두 맞아야 할 때와 하나만 맞아도 될 때를 구별하기",
        "paragraphs": [
          "Your crew sails out to catch fish in the deep sea. Each time you drop your line, a machine shows a number from 1 to 100. The number tells you what you caught. A number from 1 to 5 means a giant whale! Whales are very rare, so the whole crew cheers.",
          "A number from 6 to 25 means a shark. To check for a shark, two rules must both be true. The number must be 6 or more, and it must be 25 or less. In Python, and joins two rules. The answer is True only when both rules are True.",
          "The captain gives bonus points too. A shark or a tuna gets 10 points. Here only one rule needs to be true. The fish can be a shark, or it can be a tuna. In Python, or joins two rules too. The answer is True when at least one rule is True."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to cook fish",
            "How to check two rules at once",
            "How to build a boat"
          ],
          "answer": 1
        },
        "numberNotes": [
          {
            "number": "100",
            "note": "낚시 기계가 보여 주는 가장 큰 번호"
          },
          {
            "number": "25",
            "note": "상어 번호 구간의 마지막 수"
          },
          null
        ],
        "keySentences": [
          "The number tells you what you caught.",
          "The answer is True only when both rules are True.",
          "The answer is True when at least one rule is True."
        ],
        "keyReasons": [
          "번호 하나로 어떤 물고기인지 정해져. 그래서 번호의 구간을 확인해야 해.",
          "and는 두 규칙이 모두 True일 때만 True야.",
          "or는 두 규칙 중 하나만 True여도 True야."
        ],
        "coach": "낚시 기계와 번호 구간은 가상 설정이에요. and는 '둘 다', or는 '하나라도'라고 짧게 말해 주면 돼요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Counting the Catch",
        "goal": "구간에 들어가는 수의 개수와 점수 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "How many numbers are there from 6 to 25? Count both 6 and 25.",
            "answers": [
              "20"
            ],
            "hint": "6, 7, 8, …처럼 세지 말고 25 - 6을 먼저 구해 봐.",
            "wrongHints": {
              "19": "6과 25를 둘 다 세야 해. 25 - 6에 1을 더해 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "A cod is any number from 26 to 100. How many numbers mean a cod?",
            "answers": [
              "75"
            ],
            "hint": "100 - 26을 먼저 구해 봐.",
            "wrongHints": {
              "74": "26과 100을 둘 다 세야 해."
            }
          },
          {
            "id": "q3",
            "prompt": "Your crew catches 3 sharks and 2 tunas. Each one gives 10 bonus points. How many bonus points in all?",
            "answers": [
              "50"
            ],
            "hint": "모두 몇 마리인지 먼저 세어 봐.",
            "wrongHints": {
              "5": "5는 물고기 수야. 이 문제는 점수를 물어봐.",
              "10": "한 마리가 10점이야. 모두 몇 마리인지 세어 봐."
            }
          },
          {
            "id": "q4",
            "prompt": "A whale is 1 to 5, and a shark is 6 to 25. How many numbers mean a whale or a shark?",
            "answers": [
              "25"
            ],
            "hint": "고래 번호 개수와 상어 번호 개수를 더해 봐.",
            "wrongHints": {
              "20": "20은 상어 번호 개수야. 고래 번호 1~5도 더해."
            }
          },
          {
            "id": "q5",
            "prompt": "You fish 100 times, and every number from 1 to 100 comes up once. How many whales do you catch?",
            "answers": [
              "5"
            ],
            "hint": "고래 번호가 몇 개인지 세어 봐.",
            "wrongHints": {
              "1": "고래 번호는 1부터 5까지야. 모두 몇 개지?"
            }
          }
        ],
        "coach": "1번과 2번은 양 끝을 둘 다 세는 문제예요. 19나 74를 쓰면 화면이 바로 알려 줘요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Both Rules: and",
        "goal": "두 규칙이 모두 맞는지 확인하기 · True나 False로 답해",
        "explain": "and joins two rules. The answer is True only when both rules are True.",
        "example": "n = 10\nprint(n >= 6 and n <= 25)",
        "predicts": [
          {
            "code": "n = 30\nprint(n >= 6 and n <= 25)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "끝 번호 6은 상어일까? 무엇이 나올까?",
          "code": "n = 6\nprint(n >= 6 and n <= 25)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "6 >= 6은 True일까?",
            "두 규칙이 모두 True라서 True야."
          ],
          "solution": "True"
        },
        "coach": "30은 앞 규칙(30 >= 6)은 True지만 뒤 규칙(30 <= 25)이 False라서 전체가 False예요. 도전은 끝 번호도 포함된다는 걸 확인해요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "One Rule: or",
        "goal": "두 규칙 중 하나라도 맞는지 확인하기",
        "explain": "or joins two rules too. The answer is True when at least one rule is True.",
        "example": "fish = \"shark\"\nprint(fish == \"shark\" or fish == \"tuna\")",
        "predicts": [
          {
            "code": "fish = \"cod\"\nprint(fish == \"shark\" or fish == \"tuna\")",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "숫자로도 해 보자. 무엇이 나올까?",
          "code": "print(3 > 5 or 2 < 4)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "3 > 5와 2 < 4를 하나씩 확인해 봐.",
            "뒤 규칙이 True라서 전체가 True야."
          ],
          "solution": "True"
        },
        "coach": "cod는 shark도 tuna도 아니라서 두 규칙이 모두 False예요. or는 둘 다 False일 때만 False예요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Which Fish?",
        "goal": "and로 번호 구간 확인해서 출력하기",
        "explain": "Put an and rule after if. The line inside runs only when both rules are True.",
        "example": "roll = 4\nif roll >= 1 and roll <= 5:\n    print(\"whale\")",
        "predicts": [
          {
            "code": "roll = 9\nif roll >= 1 and roll <= 5:\n    print(\"whale\")\nprint(\"done\")",
            "inputs": [],
            "expected": "done"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "18번은 상어야. 두 숫자만 고쳐서 shark가 나오게 해 봐.",
          "code": "roll = 18\nif roll >= 1 and roll <= 5:\n    print(\"shark\")",
          "inputs": [],
          "expected": "shark",
          "hints": [
            "상어 구간은 몇부터 몇까지였지? 글 2문단을 봐.",
            "roll >= ___ and roll <= ___ 의 두 숫자를 바꿔."
          ],
          "solution": "roll = 18\nif roll >= 6 and roll <= 25:\n    print(\"shark\")"
        },
        "coach": "예측에서는 9가 고래 구간이 아니라 whale 줄을 건너뛰고 done만 나와요. 도전은 구간의 시작과 끝 숫자를 고치는 연습이에요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Bonus with or",
        "goal": "or로 둘 중 하나면 보너스 주기",
        "explain": "Put an or rule after if. The line inside runs when at least one rule is True.",
        "example": "fish = \"tuna\"\nif fish == \"shark\" or fish == \"tuna\":\n    print(10)",
        "predicts": [
          {
            "code": "fish = \"cod\"\nif fish == \"shark\" or fish == \"tuna\":\n    print(10)\nprint(\"next\")",
            "inputs": [],
            "expected": "next"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "아주 작거나 아주 큰 번호가 행운이야. 50번이면 무엇이 나올까?",
          "code": "roll = 50\nif roll <= 5 or roll >= 90:\n    print(\"lucky\")\nprint(\"end\")",
          "inputs": [],
          "expected": "end",
          "hints": [
            "50 <= 5와 50 >= 90을 하나씩 확인해 봐.",
            "둘 다 False라서 lucky 줄을 건너뛰어."
          ],
          "solution": "end"
        },
        "coach": "도전은 '5 이하이거나 90 이상'처럼 양 끝을 or로 묶는 모양이에요. and로 바꾸면 어떤 수도 True가 될 수 없다는 것도 물어볼 수 있어요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Cast a Random Line",
        "goal": "랜덤 번호에 and 규칙 쓰기 · 예제 결과를 보고 예측해",
        "explain": "random.randint(1, 100) gives a number from 1 to 100. With the same seed, you get the same number again.",
        "example": "import random\nrandom.seed(1)\nroll = random.randint(1, 100)\nprint(roll)",
        "predicts": [
          {
            "code": "import random\nrandom.seed(1)\nroll = random.randint(1, 100)\nprint(roll >= 6 and roll <= 25)",
            "inputs": [],
            "expected": "True"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "같은 번호로 다른 규칙을 확인해. 무엇이 나올까?",
          "code": "import random\nrandom.seed(1)\nroll = random.randint(1, 100)\nprint(roll <= 5 or roll >= 26)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "seed(1)이면 예제와 같은 18이 나와.",
            "18은 5 이하도, 26 이상도 아니야."
          ],
          "solution": "False"
        },
        "coach": "Unit 8의 seed처럼 같은 seed면 같은 번호(18)가 나와요. 예제 결과를 보고 예측하는 레벨이에요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Count the Sharks",
        "goal": "and 규칙으로 상어만 세기",
        "intro": "번호 세 개를 차례로 확인해. 6 이상이고 25 이하일 때만 rare가 1씩 늘어.",
        "code": "rare = 0\nfor roll in [12, 3, 20]:\n    if roll >= 6 and roll <= 25:\n        rare += 1\nprint(rare)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "rare": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "rare": "0",
              "roll": "12"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "rare": "0",
              "roll": "12"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "rare": "1",
              "roll": "12"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "rare": "1",
              "roll": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "rare": "1",
              "roll": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "rare": "1",
              "roll": "20"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "rare": "1",
              "roll": "20"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "rare": "2",
              "roll": "20"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "rare": "2",
              "roll": "20"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "끝 번호들이 섞여 있어. rare는?",
          "code": "rare = 0\nfor roll in [30, 6, 25]:\n    if roll >= 6 and roll <= 25:\n        rare += 1\nprint(rare)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "30, 6, 25를 하나씩 확인해 봐.",
            "6과 25는 끝 번호라서 상어야."
          ],
          "solution": "2"
        },
        "coach": "L5의 and 구간과 Unit 9의 개수 세기를 합쳤어요. 3은 고래라서 rare가 늘지 않아요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Bonus Points",
        "goal": "or 규칙으로 보너스 점수 더하기",
        "intro": "상어나 참치면 10점씩 더해. 대구는 점수가 없어.",
        "code": "bonus = 0\nfor fish in [\"shark\", \"cod\", \"tuna\"]:\n    if fish == \"shark\" or fish == \"tuna\":\n        bonus += 10\nprint(bonus)",
        "inputs": [],
        "expected": "20",
        "trace": [
          {
            "line": 1,
            "vars": {
              "bonus": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "bonus": "0",
              "fish": "shark"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "bonus": "0",
              "fish": "shark"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "bonus": "10",
              "fish": "shark"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "bonus": "10",
              "fish": "cod"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "bonus": "10",
              "fish": "cod"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "bonus": "10",
              "fish": "tuna"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "bonus": "10",
              "fish": "tuna"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "bonus": "20",
              "fish": "tuna"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "bonus": "20",
              "fish": "tuna"
            },
            "output": "20",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 참치, 참치, 대구야. bonus는?",
          "code": "bonus = 0\nfor fish in [\"tuna\", \"tuna\", \"cod\"]:\n    if fish == \"shark\" or fish == \"tuna\":\n        bonus += 10\nprint(bonus)",
          "inputs": [],
          "expected": "20",
          "hints": [
            "참치가 몇 마리지?",
            "10 + 10이야."
          ],
          "solution": "20"
        },
        "coach": "L6의 or와 Unit 5의 누적을 합쳤어요. cod일 때 bonus가 그대로인 순간을 보게 해 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Fishing Log",
        "goal": "잘못된 구간 숫자를 고치고, 상어 구간을 직접 채우기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Too Many Whales",
            "guide": "고래(1~5)만 세려는데 3이 나와. 에러는 없어. 18도 고래로 센 것 같아. 어디가 틀렸을까?",
            "code": "whale = 0\nfor roll in [3, 18, 50, 5]:\n    if roll >= 1 and roll <= 25:\n        whale += 1\nprint(whale)",
            "inputs": [],
            "expected": "2",
            "hints": [
              "18은 고래일까? 고래 구간의 끝 번호를 확인해 봐.",
              "roll <= 25의 25를 고래 구간의 끝 번호로 바꿔."
            ],
            "solution": "whale = 0\nfor roll in [3, 18, 50, 5]:\n    if roll >= 1 and roll <= 5:\n        whale += 1\nprint(whale)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "100 Casts",
            "guide": "낚시를 100번 해서 상어를 세어 봐. 빈칸(___) 두 곳에 상어 구간의 시작 번호와 끝 번호를 써. 빈칸을 먼저 채우고 실행해.",
            "code": "import random\nrandom.seed(4)\nshark = 0\nfor i in range(100):\n    roll = random.randint(1, 100)\n    if roll >= ___ and roll <= ___:\n        shark += 1\nprint(shark)",
            "inputs": [],
            "expected": "20",
            "hints": [
              "상어 구간은 글 2문단에 있어.",
              "roll >= 6 and roll <= ___ 모양이야."
            ],
            "solution": "import random\nrandom.seed(4)\nshark = 0\nfor i in range(100):\n    roll = random.randint(1, 100)\n    if roll >= 6 and roll <= 25:\n        shark += 1\nprint(shark)"
          }
        ],
        "celebrate": "낚시 성공! 100번 중 상어가 20번 나왔어. 번호 100개 중 상어 번호도 20개였지?",
        "coach": "a는 에러 없이 숫자가 틀린 버그예요. b의 정답 20은 수학 1번의 20과 같아요. 랜덤인데도 기대한 개수와 딱 맞아서 아이들이 신기해해요."
      }
    ]
  },
  {
    "id": "unit22",
    "number": 22,
    "title": "Boss Crit Lab",
    "titleKo": "보스전 치명타 공식",
    "subject": "Games & Math",
    "concepts": [
      "every third turn",
      "taking away HP",
      "two rules with and",
      "a critical hit",
      "fighting until HP is 0"
    ],
    "theme": {
      "main": "#3d0f14",
      "accent": "#ff8a5c",
      "soft": "#5c1a22"
    },
    "words": {
      "attack": [
        "to try to hurt an enemy",
        "공격하다, 공격"
      ],
      "attacking": [
        "trying to hurt an enemy",
        "공격하는"
      ],
      "attacks": [
        "tries to hurt an enemy",
        "공격하다"
      ],
      "blocks": [
        "stands in the way",
        "막다"
      ],
      "boss": [
        "the strongest enemy in a game",
        "보스(게임의 강한 적)"
      ],
      "colon": [
        "the mark : that ends an if or while line",
        "쌍점(:)"
      ],
      "critical": [
        "very strong, much bigger than usual",
        "치명적인, 치명타의"
      ],
      "damage": [
        "how much you hurt something",
        "피해, 데미지"
      ],
      "defeat": [
        "to win against someone",
        "이기다, 물리치다"
      ],
      "fight": [
        "a battle between two sides",
        "싸움, 싸우다"
      ],
      "health": [
        "how strong and well something is",
        "체력, 건강"
      ],
      "hero": [
        "the brave main person in a story",
        "영웅, 주인공"
      ],
      "hp": [
        "health points in a game",
        "체력(HP)"
      ],
      "normal": [
        "usual, not special",
        "보통의, 평범한"
      ],
      "third": [
        "number 3 in order",
        "세 번째"
      ],
      "took": [
        "needed, used (time)",
        "(시간이) 걸렸다"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Rules and Repeats",
        "goal": "and 규칙, while 두 배, 반복해서 더하기",
        "items": [
          {
            "kind": "predict",
            "from": "unit21",
            "code": "n = 30\nprint(n >= 6 and n <= 25)",
            "inputs": [],
            "expected": "False"
          },
          {
            "kind": "predict",
            "from": "unit18",
            "code": "n = 1\nwhile n < 10:\n    n = n * 2\nprint(n)",
            "inputs": [],
            "expected": "16"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "점수 0에서 10을 두 번 더해서 20이 나오게 해 봐. 더하는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "score = 0",
                "indent": 0
              },
              {
                "text": "for i in range(2):",
                "indent": 0
              },
              {
                "text": "score += 10",
                "indent": 1
              },
              {
                "text": "print(score)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "20"
          }
        ],
        "coach": "두 번째 문제는 while이 언제 멈추는지 보는 문제예요. 오늘은 보스 체력이 0이 될 때까지 싸워요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Castle Boss",
        "goal": "치명타가 언제 나오는지, 싸움이 언제 끝나는지 찾기",
        "paragraphs": [
          "A huge boss blocks the castle gate. It has 120 health points, or HP. Each turn, your hero attacks once. A normal attack takes away 10 HP. When the HP reaches 0, the boss falls and the gate opens.",
          "Every third turn, your hero lands a critical hit. A critical hit takes away 40 HP instead of 10. Turns 3, 6, and 9 are critical turns. How can Python know? If the turn number divided by 3 leaves no remainder, it is a critical turn.",
          "Your hero does not know how many turns the fight will take. So Python keeps attacking while the boss still has HP left. When the HP is 0, the rule hp > 0 becomes False, and the loop stops. Then Python shows how many turns it took."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to beat a boss with math",
            "How to draw a castle",
            "How to grow a garden"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "120",
            "note": "보스의 처음 체력"
          },
          {
            "number": "40",
            "note": "치명타 한 번에 줄어드는 체력"
          },
          null
        ],
        "keySentences": [
          "A normal attack takes away 10 HP.",
          "If the turn number divided by 3 leaves no remainder, it is a critical turn.",
          "So Python keeps attacking while the boss still has HP left."
        ],
        "keyReasons": [
          "평소 공격의 힘이야. 체력에서 10씩 빼.",
          "3으로 나눈 나머지가 0인지 보면 치명타 턴을 찾을 수 있어. % 기호를 써.",
          "몇 턴이 걸릴지 모를 때 while을 써. 체력이 남아 있는 동안 계속해."
        ],
        "coach": "보스와 체력은 가상 게임 설정이에요. 체력은 0에서 딱 멈추도록 숫자를 맞춰 두어서 음수는 나오지 않아요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: How Many Turns?",
        "goal": "치명타가 섞인 데미지와 턴 수 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "In turns 1, 2 and 3, the hero does 10, 10 and 40 damage. How much damage is that in all?",
            "answers": [
              "60"
            ],
            "hint": "세 수를 모두 더해 봐.",
            "wrongHints": {
              "30": "3번째 턴은 치명타라서 40이야."
            }
          },
          {
            "id": "q2",
            "prompt": "The boss has 120 HP. Every 3 turns take away 60 HP. How many turns does it take to reach 0?",
            "answers": [
              "6"
            ],
            "hint": "3턴 묶음이 몇 번 필요한지 먼저 구해 봐.",
            "wrongHints": {
              "2": "2는 3턴 묶음의 개수야. 턴이 모두 몇 번인지 물어봐."
            }
          },
          {
            "id": "q3",
            "prompt": "A bigger boss has 180 HP. How many 3-turn groups does it take to reach 0?",
            "answers": [
              "3"
            ],
            "hint": "한 묶음이 60이야. 60을 몇 번 더하면 180일까?"
          },
          {
            "id": "q4",
            "prompt": "Which turn is the first critical turn after turn 10?",
            "answers": [
              "12"
            ],
            "hint": "10보다 큰 수 중에서 3으로 나누어떨어지는 첫 수를 찾아 봐.",
            "wrongHints": {
              "11": "11을 3으로 나누면 나머지가 있어. 다음 수를 확인해 봐."
            }
          },
          {
            "id": "q5",
            "prompt": "From turn 1 to turn 12, how many critical turns are there?",
            "answers": [
              "4"
            ],
            "hint": "3, 6, …처럼 적어 봐.",
            "wrongHints": {
              "3": "12도 3으로 나누어떨어져. 12번 턴도 세."
            }
          }
        ],
        "coach": "2번은 '묶음의 개수'와 '턴의 개수'를 구별하는 문제예요. 2를 쓰면 화면이 알려 줘요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Every Third Turn",
        "goal": "3으로 나누어떨어지는지 확인하기 · True나 False로 답해",
        "explain": "turn % 3 is the remainder. If it is 0, turn % 3 == 0 is True, and it is a critical turn.",
        "example": "turn = 6\nprint(turn % 3 == 0)",
        "predicts": [
          {
            "code": "turn = 7\nprint(turn % 3 == 0)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 == 0이 없어. 무엇이 나올까?",
          "code": "turn = 9\nprint(turn % 3)",
          "inputs": [],
          "expected": "0",
          "hints": [
            "%는 나머지를 구해. 9를 3으로 나누면 나머지는?",
            "비교가 없으니 True가 아니라 나머지 숫자가 나와."
          ],
          "solution": "0"
        },
        "coach": "Unit 4에서 True/False 상자에 나머지를 쓴 적이 있어요. 이 도전으로 '나머지(0)'와 '나머지가 0인가?(True)'의 차이를 짚어 주세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Take Away HP",
        "goal": "-=로 체력 줄이기",
        "explain": "hp -= 25 takes 25 away from hp. It is a short way to write hp = hp - 25.",
        "example": "hp = 100\nhp -= 25\nprint(hp)",
        "predicts": [
          {
            "code": "hp = 50\nhp -= 10\nhp -= 40\nprint(hp)",
            "inputs": [],
            "expected": "0"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "체력 90에서 30을 빼서 60이 나오게 기호 하나만 고쳐 봐.",
          "code": "hp = 90\nhp += 30\nprint(hp)",
          "inputs": [],
          "expected": "60",
          "hints": [
            "체력은 줄어들어야 해.",
            "+=를 -=로 바꿔."
          ],
          "solution": "hp = 90\nhp -= 30\nprint(hp)"
        },
        "coach": "Unit 18의 연료 줄이기와 같은 -=예요. 예측은 평소 공격 한 번과 치명타 한 번을 맞은 모습이에요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Two Rules Together",
        "goal": "and와 or로 턴 규칙 묶기",
        "explain": "You can join a remainder rule and a size rule with and or or.",
        "example": "t = 4\nprint(t % 2 == 0 and t >= 4)",
        "predicts": [
          {
            "code": "t = 2\nprint(t % 2 == 0 and t >= 4)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 or야. 무엇이 나올까?",
          "code": "t = 6\nprint(t % 3 == 0 or t > 10)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "앞 규칙 6 % 3 == 0은 True일까?",
            "하나가 True라서 전체가 True야."
          ],
          "solution": "True"
        },
        "coach": "Unit 21의 and, or를 나머지 규칙과 함께 써 봐요. 2는 짝수지만 4 이상이 아니라서 False예요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Critical Hit!",
        "goal": "치명타 턴에만 40 보여 주기",
        "explain": "Put the remainder rule after if. The line inside runs only on a critical turn.",
        "example": "turn = 3\nif turn % 3 == 0:\n    print(40)",
        "predicts": [
          {
            "code": "turn = 5\nif turn % 3 == 0:\n    print(40)\nprint(10)",
            "inputs": [],
            "expected": "10"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "두 턴을 차례로 확인해. 무엇이 나올까?",
          "code": "for turn in [2, 3]:\n    if turn % 3 == 0:\n        print(turn)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "2와 3 중에서 3으로 나누어떨어지는 수는?",
            "3만 나와."
          ],
          "solution": "3"
        },
        "coach": "예측에서 5는 치명타 턴이 아니라서 40을 건너뛰고 10만 나와요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Fight to Zero",
        "goal": "체력이 0이 될 때까지 while로 공격하기",
        "explain": "while hp > 0 keeps attacking as long as the boss has HP. It stops when hp becomes 0.",
        "example": "hp = 90\nwhile hp > 0:\n    hp -= 30\nprint(hp)",
        "predicts": [
          {
            "code": "hp = 50\nwhile hp > 20:\n    hp -= 10\nprint(hp)",
            "inputs": [],
            "expected": "20"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "한 방에 끝날까? 무엇이 나올까?",
          "code": "hp = 40\nwhile hp > 0:\n    hp -= 40\nprint(hp)",
          "inputs": [],
          "expected": "0",
          "hints": [
            "40에서 40을 빼면?",
            "0 > 0은 False라서 바로 멈춰."
          ],
          "solution": "0"
        },
        "coach": "90 → 60 → 30 → 0에서 멈춰요. 예측은 20에서 멈추는 걸 보는 거예요. 20 > 20이 False이기 때문이에요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Three Turns",
        "goal": "치명타가 섞인 세 턴 동안 체력 따라가기",
        "intro": "1턴, 2턴은 10씩, 3턴은 치명타 40을 빼. hp가 어떻게 줄어드는지 따라가 봐.",
        "code": "hp = 100\nfor t in [1, 2, 3]:\n    if t % 3 == 0:\n        hp -= 40\n    else:\n        hp -= 10\nprint(hp)",
        "inputs": [],
        "expected": "40",
        "trace": [
          {
            "line": 1,
            "vars": {
              "hp": "100"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "hp": "100",
              "t": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hp": "100",
              "t": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "hp": "90",
              "t": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "hp": "90",
              "t": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hp": "90",
              "t": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "hp": "80",
              "t": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "hp": "80",
              "t": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hp": "80",
              "t": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hp": "40",
              "t": "3"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 7,
            "vars": {
              "hp": "40",
              "t": "3"
            },
            "output": "40",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "4턴까지 싸우면 hp는?",
          "code": "hp = 100\nfor t in [1, 2, 3, 4]:\n    if t % 3 == 0:\n        hp -= 40\n    else:\n        hp -= 10\nprint(hp)",
          "inputs": [],
          "expected": "30",
          "hints": [
            "3턴까지는 40이 남아.",
            "4턴은 평소 공격이라 10을 빼."
          ],
          "solution": "30"
        },
        "coach": "L6의 치명타 if에 Unit 3의 else를 붙였어요. 3턴에서 else가 아니라 if 안쪽으로 가는 순간을 봐 주세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Count the Turns",
        "goal": "while로 체력이 0이 될 때까지 턴 세기",
        "intro": "hp가 0보다 큰 동안 공격하면서 turn을 1씩 늘려. 비교 상자에는 True나 False를 써 줘.",
        "code": "hp = 60\nturn = 0\nwhile hp > 0:\n    turn += 1\n    hp -= 30\nprint(turn)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "hp": "60"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "hp": "60",
              "turn": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "hp": "60",
              "turn": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hp": "60",
              "turn": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "hp": "30",
              "turn": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "hp": "30",
              "turn": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "hp": "30",
              "turn": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "hp": "0",
              "turn": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "hp": "0",
              "turn": "2",
              "0 > 0": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "hp": "0",
              "turn": "2"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "체력이 90이면 몇 턴일까?",
          "code": "hp = 90\nturn = 0\nwhile hp > 0:\n    turn += 1\n    hp -= 30\nprint(turn)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "90 → 60 → 30 → … 다음은?",
            "30씩 세 번이면 0이야."
          ],
          "solution": "3"
        },
        "coach": "Unit 18의 while 횟수 세기와 같아요. 마지막에 0 > 0이 False가 되어 멈추는 순간을 물어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Defeat the Boss",
        "goal": "빠진 쌍점을 고치고, 치명타 if 한 줄을 직접 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Missing Colon",
            "guide": "90 체력 보스를 몇 턴에 쓰러뜨리는지 세는데 SyntaxError가 나. 에러가 가리키는 줄을 L7과 비교해 봐.",
            "code": "hp = 90\nturns = 0\nwhile hp > 0\n    hp -= 30\n    turns += 1\nprint(turns)",
            "inputs": [],
            "expected": "3",
            "hints": [
              "while 줄 끝에는 무엇이 있어야 하지?",
              "while hp > 0 끝에 :를 붙여."
            ],
            "solution": "hp = 90\nturns = 0\nwhile hp > 0:\n    hp -= 30\n    turns += 1\nprint(turns)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "The Critical Rule",
            "guide": "120 체력 보스와 6턴을 싸워. 빈칸(___) 줄에 '3번째 턴마다 치명타'인지 묻는 if 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "hp = 120\nfor t in range(1, 7):\n    ___\n        hp -= 40\n    else:\n        hp -= 10\nprint(hp)",
            "inputs": [],
            "expected": "0",
            "hints": [
              "치명타는 3으로 나누어떨어지는 턴이야. L3의 규칙을 떠올려 봐.",
              "if t % ___ == ___: 모양이야. 끝의 쌍점도 잊지 마."
            ],
            "solution": "hp = 120\nfor t in range(1, 7):\n    if t % 3 == 0:\n        hp -= 40\n    else:\n        hp -= 10\nprint(hp)"
          }
        ],
        "celebrate": "보스 처치! 120 → 110 → 100 → 60 → 50 → 40 → 0, 6턴 만에 성문이 열렸어.",
        "coach": "a는 실제로 SyntaxError가 나요. b는 if 줄 하나를 통째로 쓰는 문제예요. 정답은 0이에요. 수학 2번의 6턴과 같아요."
      }
    ]
  },
  {
    "id": "unit23",
    "number": 23,
    "title": "Clicker Growth Race",
    "titleKo": "클리커 폭증 경주",
    "subject": "Patterns & Math",
    "concepts": [
      "adding the same amount",
      "doubling",
      "who is ahead?",
      "doubling to a goal",
      "two rules in a loop"
    ],
    "theme": {
      "main": "#1f3a0f",
      "accent": "#d4ff5c",
      "soft": "#2f5518"
    },
    "words": {
      "ahead": [
        "in front, winning",
        "앞서서"
      ],
      "bank": [
        "a place that keeps money safe",
        "은행"
      ],
      "clicker": [
        "a game where you click to get points",
        "클리커(누를 때마다 점수가 오르는 게임)"
      ],
      "coin": [
        "a small round piece of money",
        "동전"
      ],
      "coins": [
        "small round pieces of money",
        "동전들"
      ],
      "comeback": [
        "winning after being behind",
        "역전"
      ],
      "finally": [
        "at last, after a long time",
        "마침내"
      ],
      "growth": [
        "getting bigger",
        "성장, 커짐"
      ],
      "lead": [
        "first place in a race",
        "선두, 앞섬"
      ],
      "taken": [
        "got, took",
        "차지한, 가져간"
      ],
      "win": [
        "to be first in a race or game",
        "이기다"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Turns and Doubles",
        "goal": "치명타 턴 확인, or 규칙, while 두 배 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit22",
            "code": "turn = 9\nprint(turn % 3 == 0)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "predict",
            "from": "unit21",
            "code": "fish = \"cod\"\nprint(fish == \"shark\" or fish == \"cod\")",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "order",
            "from": "unit18",
            "prompt": "1에서 시작해 두 배씩 키워서 16이 나오게 해 봐. 두 배 하는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "n = 1",
                "indent": 0
              },
              {
                "text": "while n < 16:",
                "indent": 0
              },
              {
                "text": "n = n * 2",
                "indent": 1
              },
              {
                "text": "print(n)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "16"
          }
        ],
        "coach": "세 번째 문제의 두 배씩 커지기가 오늘의 주인공이에요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Two Clicker Machines",
        "goal": "꾸준히 더하기와 두 배 되기 중 무엇이 결국 이기는지 찾기",
        "paragraphs": [
          "Two clicker machines are in a race. Machine A starts with 30 coins. Every turn, it adds 10 more coins. Machine B starts with only 1 coin. Every turn, its coins double. At first, Machine A is far ahead. Which machine do you think will win?",
          "Look at the first few turns. Machine B has 2, then 4, then 8, then 16 coins. Machine A has 40, then 50, then 60, then 70 coins. Adding 10 makes the coins grow by the same amount each time. Doubling makes them grow faster and faster.",
          "So when does Machine B pass Machine A? You could keep writing numbers by hand. Or Python can do it for you with a while loop. It keeps playing turns while b is less than a, and it counts the turns. When the loop stops, B has finally taken the lead."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How fast doubling grows",
            "How to fix a machine",
            "How to save coins in a bank"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "30",
            "note": "기계 A가 처음 가진 동전"
          },
          {
            "number": "16",
            "note": "4번째 턴 뒤 기계 B의 동전"
          },
          null
        ],
        "keySentences": [
          "At first, Machine A is far ahead.",
          "Doubling makes them grow faster and faster.",
          "It keeps playing turns while b is less than a, and it counts the turns."
        ],
        "keyReasons": [
          "처음에는 A가 이기고 있어. 결과가 뒤집히는 게 이 이야기의 재미야.",
          "10씩 더하기와 두 배 되기의 차이를 한 문장으로 말해.",
          "역전이 언제 일어나는지 while로 찾는 방법이야. 미션 b에서 직접 써 봐."
        ],
        "coach": "클리커 기계는 가상 설정이에요. 두 배씩 커지는 것을 '폭증'이라고 불러요. 7번째 턴에 B가 128로 A의 100을 넘어요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Who Is Ahead?",
        "goal": "더하기와 두 배 되기를 비교하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "Machine B starts with 1 coin and doubles every turn. How many coins does it have after 5 turns?",
            "answers": [
              "32"
            ],
            "hint": "1, 2, 4, …처럼 다섯 번 두 배로 해 봐.",
            "wrongHints": {
              "10": "두 배는 2를 곱하는 거야. 2를 더하는 게 아니야.",
              "16": "16은 4번째 턴 뒤야. 한 번 더 두 배로 해 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "Machine A starts with 30 coins and adds 10 every turn. How many coins does it have after 5 turns?",
            "answers": [
              "80"
            ],
            "hint": "30에서 시작해서 10을 다섯 번 더해 봐.",
            "wrongHints": {
              "50": "처음 30에서 시작해야 해."
            }
          },
          {
            "id": "q3",
            "prompt": "After 6 turns, A has 90 coins and B has 64 coins. How many more coins does A have?",
            "answers": [
              "26"
            ],
            "hint": "큰 수에서 작은 수를 빼 봐."
          },
          {
            "id": "q4",
            "prompt": "After 7 turns, A has 100 coins and B has 128 coins. How many more coins does B have?",
            "answers": [
              "28"
            ],
            "hint": "128에서 100을 빼 봐."
          },
          {
            "id": "q5",
            "prompt": "On which turn does Machine B first have more coins than Machine A?",
            "answers": [
              "7"
            ],
            "hint": "3번과 4번 문제를 비교해 봐.",
            "wrongHints": {
              "6": "6번째 턴에는 B가 64, A가 90이야. 아직 A가 앞서."
            }
          }
        ],
        "coach": "1번에서 10을 쓰면 '두 배'를 '2 더하기'로 생각한 거예요. 화면이 알려 줘요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Add the Same Amount",
        "goal": "+=로 꾸준히 더하기",
        "explain": "a += 10 adds 10 to a. Do it again, and a grows by 10 again.",
        "example": "a = 30\na += 10\nprint(a)",
        "predicts": [
          {
            "code": "a = 30\na += 10\na += 10\nprint(a)",
            "inputs": [],
            "expected": "50"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "반복으로 세 번 더하면?",
          "code": "a = 30\nfor i in range(3):\n    a += 10\nprint(a)",
          "inputs": [],
          "expected": "60",
          "hints": [
            "30에 10을 세 번 더해.",
            "40, 50, 60이야."
          ],
          "solution": "60"
        },
        "coach": "Unit 5의 +=를 다시 써요. 기계 A가 하는 일이에요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Double It",
        "goal": "곱하기 2로 두 배 만들기",
        "explain": "b = b * 2 makes b twice as big. Doing it again and again makes b grow very fast.",
        "example": "b = 2\nb = b * 2\nprint(b)",
        "predicts": [
          {
            "code": "b = 1\nfor i in range(3):\n    b = b * 2\nprint(b)",
            "inputs": [],
            "expected": "8"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "다섯 번 두 배로 하면? 수학 1번과 비교해 봐.",
          "code": "b = 1\nfor i in range(5):\n    b = b * 2\nprint(b)",
          "inputs": [],
          "expected": "32",
          "hints": [
            "1, 2, 4, 8, … 다음은?",
            "다섯 번 하면 32야."
          ],
          "solution": "32"
        },
        "coach": "기계 B가 하는 일이에요. 더하기와 달리 커지는 양이 점점 커져요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Who Is Ahead?",
        "goal": "두 기계의 동전 비교하기 · True나 False로 답해",
        "explain": "Use > or < to compare the two machines. The answer is True or False.",
        "example": "a = 60\nb = 8\nprint(b > a)",
        "predicts": [
          {
            "code": "a = 100\nb = 128\nprint(b > a)",
            "inputs": [],
            "expected": "True"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "4번째 턴 뒤야. 무엇이 나올까?",
          "code": "a = 70\nb = 16\nprint(b < a)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "16과 70 중 어느 쪽이 클까?",
            "B가 A보다 작으니 True야."
          ],
          "solution": "True"
        },
        "coach": "3번째 턴 뒤(A 60, B 8)와 7번째 턴 뒤(A 100, B 128)를 비교해요. 역전되면 b > a가 True가 돼요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Double to a Goal",
        "goal": "목표를 넘을 때까지 두 배로 키우기",
        "explain": "while b < 16 keeps doubling until b is 16 or more.",
        "example": "b = 1\nwhile b < 16:\n    b = b * 2\nprint(b)",
        "predicts": [
          {
            "code": "b = 1\nwhile b < 20:\n    b = b * 2\nprint(b)",
            "inputs": [],
            "expected": "32"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3에서 시작하면 어디서 멈출까?",
          "code": "b = 3\nwhile b < 20:\n    b = b * 2\nprint(b)",
          "inputs": [],
          "expected": "24",
          "hints": [
            "3, 6, 12, … 다음은?",
            "24가 되면 24 < 20이 False라서 멈춰."
          ],
          "solution": "24"
        },
        "coach": "예측에서 20에 딱 멈추지 않고 32가 되는 걸 확인해요. Unit 18의 목표 넘기와 같아요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Between Two Rules",
        "goal": "and로 두 규칙 사이의 값만 고르기",
        "explain": "Use and to keep only the values that follow both rules.",
        "example": "for b in [2, 4, 8, 16]:\n    if b > 5 and b < 10:\n        print(b)",
        "predicts": [
          {
            "code": "for b in [4, 8, 16, 32]:\n    if b > 10 and b < 20:\n        print(b)",
            "inputs": [],
            "expected": "16"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 or야. 무엇이 나올까?",
          "code": "for b in [1, 2, 4, 8]:\n    if b < 2 or b > 5:\n        print(b)",
          "inputs": [],
          "expected": "1\n8",
          "hints": [
            "1, 2, 4, 8을 하나씩 확인해 봐.",
            "1은 앞 규칙, 8은 뒤 규칙에 맞아."
          ],
          "solution": "1\n8"
        },
        "coach": "두 배씩 커지는 수들 중에서 and로 구간 안의 수만 골라요. L9에서는 이 and를 while에 써요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "The Comeback",
        "goal": "두 배가 꾸준한 더하기를 따라잡는 순간 찾기",
        "intro": "a는 1씩, b는 두 배씩 커져. b가 a보다 작은 동안 반복해. 비교 상자에는 True나 False를 써 줘.",
        "code": "a = 5\nb = 2\nwhile b < a:\n    a += 1\n    b = b * 2\nprint(b)",
        "inputs": [],
        "expected": "8",
        "trace": [
          {
            "line": 1,
            "vars": {
              "a": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "a": "5",
              "b": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "a": "5",
              "b": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "a": "6",
              "b": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "a": "6",
              "b": "4"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "a": "6",
              "b": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "a": "7",
              "b": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "a": "7",
              "b": "8"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "a": "7",
              "b": "8",
              "8 < 7": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "a": "7",
              "b": "8"
            },
            "output": "8",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "a = 10, b = 1이면 b는 몇에서 멈출까?",
          "code": "a = 10\nb = 1\nwhile b < a:\n    a += 1\n    b = b * 2\nprint(b)",
          "inputs": [],
          "expected": "16",
          "hints": [
            "a는 11, 12, 13, …, b는 2, 4, 8, …로 커져.",
            "b가 16일 때 a는 14야."
          ],
          "solution": "16"
        },
        "coach": "L4의 두 배와 L6의 while을 합쳤어요. 8 < 7이 False가 되어 멈추는 순간이 역전이에요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Three Times a Day",
        "goal": "and로 두 규칙을 지키며 세 배로 키우기",
        "intro": "동전이 10보다 작고, 날짜도 2일보다 적은 동안만 반복해. 두 규칙 중 하나라도 False면 멈춰.",
        "code": "coins = 1\ndays = 0\nwhile coins < 10 and days < 2:\n    coins = coins * 3\n    days += 1\nprint(coins)",
        "inputs": [],
        "expected": "9",
        "trace": [
          {
            "line": 1,
            "vars": {
              "coins": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "coins": "1",
              "days": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "coins": "1",
              "days": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "coins": "3",
              "days": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "coins": "3",
              "days": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "coins": "3",
              "days": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "coins": "9",
              "days": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "coins": "9",
              "days": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "coins": "9",
              "days": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "coins": "9",
              "days": "2"
            },
            "output": "9",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3일까지 하면 coins는?",
          "code": "coins = 1\ndays = 0\nwhile coins < 10 and days < 3:\n    coins = coins * 3\n    days += 1\nprint(coins)",
          "inputs": [],
          "expected": "27",
          "hints": [
            "1, 3, 9, … 다음은?",
            "9 < 10이고 2 < 3이라서 한 번 더 세 배를 해."
          ],
          "solution": "27"
        },
        "coach": "L7의 and를 while에 썼어요. 9에서 멈추는 이유가 동전이 아니라 날짜 규칙이라는 걸 짚어 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Growth Race",
        "goal": "두 배 규칙을 고치고, 역전될 때까지 반복하는 while 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Not Doubling",
            "guide": "B는 매 턴 두 배가 되어야 하는데 6턴 뒤에도 False가 나와. 에러는 없어. B의 줄을 확인해 봐.",
            "code": "a = 20\nb = 2\nfor i in range(6):\n    a += 5\n    b += 2\nprint(b > a)",
            "inputs": [],
            "expected": "True",
            "hints": [
              "두 배는 더하기일까, 곱하기일까?",
              "b += 2를 b = b * 2로 고쳐."
            ],
            "solution": "a = 20\nb = 2\nfor i in range(6):\n    a += 5\n    b = b * 2\nprint(b > a)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "When Does B Win?",
            "guide": "A는 30에서 10씩, B는 1에서 두 배씩 커져. 빈칸(___) 줄에 'B가 A보다 적은 동안 반복'하는 while 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "a = 30\nb = 1\nturns = 0\n___\n    a += 10\n    b = b * 2\n    turns += 1\nprint(turns)",
            "inputs": [],
            "expected": "7",
            "hints": [
              "B가 A를 넘을 때까지 계속해야 해. L8의 while을 떠올려 봐.",
              "while ___ < ___: 모양이야. 끝의 쌍점도 잊지 마."
            ],
            "solution": "a = 30\nb = 1\nturns = 0\nwhile b < a:\n    a += 10\n    b = b * 2\n    turns += 1\nprint(turns)"
          }
        ],
        "celebrate": "역전 성공! 7턴 만에 B가 128개로 A의 100개를 넘었어. 두 배의 힘이야.",
        "coach": "a는 에러 없이 결과만 틀린 버그예요. b의 정답 7은 수학 5번의 답과 같아요."
      }
    ]
  },
  {
    "id": "unit24",
    "number": 24,
    "title": "Coin Streak Lab",
    "titleKo": "동전 연속 앞면 실험",
    "subject": "Chance & Math",
    "concepts": [
      "heads is 1",
      "a streak goes back to 0",
      "keeping the best",
      "random coin flips",
      "counting heads"
    ],
    "theme": {
      "main": "#3a2c05",
      "accent": "#ffd75e",
      "soft": "#574310"
    },
    "words": {
      "buy": [
        "to get something with money",
        "사다"
      ],
      "candy": [
        "a sweet food",
        "사탕"
      ],
      "coin": [
        "a small round piece of money",
        "동전"
      ],
      "coins": [
        "small round pieces of money",
        "동전들"
      ],
      "colon": [
        "the mark : that ends an if or for line",
        "쌍점(:)"
      ],
      "flip": [
        "to throw a coin so it turns over",
        "(동전을) 던지다, 뒤집다"
      ],
      "flips": [
        "throws of a coin",
        "동전 던지기(여러 번)"
      ],
      "heads": [
        "the side of a coin with a face",
        "(동전의) 앞면"
      ],
      "seen": [
        "looked at, watched",
        "본"
      ],
      "surprise": [
        "something you did not expect",
        "놀라운 일"
      ],
      "tails": [
        "the other side of a coin",
        "(동전의) 뒷면"
      ],
      "things": [
        "objects or events",
        "것들, 일들"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Double, Biggest, Seed",
        "goal": "두 배 키우기, 가장 큰 값 찾기, 주사위 준비 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit23",
            "code": "b = 1\nb = b * 2\nb = b * 2\nprint(b)",
            "inputs": [],
            "expected": "4"
          },
          {
            "kind": "predict",
            "from": "unit10",
            "code": "print(max([2, 5, 3]))",
            "inputs": [],
            "expected": "5"
          },
          {
            "kind": "order",
            "from": "unit8",
            "prompt": "주사위를 굴리기 전에 준비하는 줄부터 순서대로 놓아 봐. 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "import random",
                "indent": 0
              },
              {
                "text": "random.seed(1)",
                "indent": 0
              },
              {
                "text": "print(random.randint(1, 6))",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "2"
          }
        ],
        "coach": "두 번째 문제의 max가 오늘 최고 기록을 찾을 때 다시 나와요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Heads in a Row",
        "goal": "연속 기록이 언제 늘고 언제 0으로 돌아가는지 찾기",
        "paragraphs": [
          "Flip a coin and it lands on heads or tails. In this lab, heads is 1 and tails is 0. Each flip is a surprise, but some things happen again and again. Have you ever seen heads three times in a row? That is called a streak of 3.",
          "To count a streak, add 1 every time you get heads. But when tails comes, the streak breaks. Then the streak goes back to 0, and you start counting again from the next heads. You also keep a best score, the longest streak so far.",
          "If you flip a coin 50 times, how long do you think the best streak will be? Many people guess 2 or 3. Let Python flip the coins for you. It can count every streak and remember the best one."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to make a coin",
            "How to count heads in a row",
            "How to buy candy with coins"
          ],
          "answer": 1
        },
        "numberNotes": [
          {
            "number": "3",
            "note": "앞면이 세 번 이어진 연속 기록"
          },
          null,
          {
            "number": "50",
            "note": "동전을 던지는 횟수"
          }
        ],
        "keySentences": [
          "That is called a streak of 3.",
          "Then the streak goes back to 0, and you start counting again from the next heads.",
          "It can count every streak and remember the best one."
        ],
        "keyReasons": [
          "연속 기록이 무엇인지 알려 줘.",
          "뒷면이 나오면 연속 기록을 0으로 되돌려. 미션의 빈칸이 바로 이 줄이야.",
          "연속 기록과 최고 기록, 두 가지를 기억해야 해."
        ],
        "coach": "앞면 1, 뒷면 0으로 정한 실험이에요. Unit 14 테니스 연속 성공과 같은 생각이에요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Read the Flips",
        "goal": "동전 기록에서 앞면 수와 가장 긴 연속 찾기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "Look at these flips: 1, 1, 0, 1, 1, 1, 0. How many heads are there?",
            "answers": [
              "5"
            ],
            "hint": "1이 몇 개인지 세어 봐.",
            "wrongHints": {
              "7": "7은 던진 횟수야. 앞면(1)만 세어 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "In the same flips, what is the longest streak of heads?",
            "answers": [
              "3"
            ],
            "hint": "0 없이 이어진 1을 묶어 봐.",
            "wrongHints": {
              "5": "5는 앞면 전체 개수야. 0 없이 이어진 1만 세어 봐.",
              "2": "2는 첫 번째 묶음이야. 뒤쪽 묶음도 확인해 봐."
            }
          },
          {
            "id": "q3",
            "prompt": "In the same flips, how many tails are there?",
            "answers": [
              "2"
            ],
            "hint": "0이 몇 개인지 세어 봐."
          },
          {
            "id": "q4",
            "prompt": "You flip a coin 50 times and get 27 heads. How many tails do you get?",
            "answers": [
              "23"
            ],
            "hint": "모두 50번이야. 앞면을 빼 봐."
          },
          {
            "id": "q5",
            "prompt": "Your streak is 4. Then you get tails. What is your streak now?",
            "answers": [
              "0"
            ],
            "hint": "뒷면이 나오면 연속 기록이 어떻게 되지? 글 2문단을 봐.",
            "wrongHints": {
              "3": "뒷면이 나오면 1을 빼는 게 아니라 처음부터 다시 세."
            }
          }
        ],
        "coach": "2번의 3이 미션 b의 정답과 같아요. 5번에서 3을 쓰면 '하나 빼기'로 생각한 거예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Is It Heads?",
        "goal": "앞면(1)인지 확인하기 · True나 False로 답해",
        "explain": "coin == 1 asks if the coin is heads. The answer is True or False.",
        "example": "coin = 1\nprint(coin == 1)",
        "predicts": [
          {
            "code": "coin = 0\nprint(coin == 1)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "리스트의 1번 칸은 앞면일까?",
          "code": "flips = [1, 0, 1]\nprint(flips[1] == 1)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "리스트는 0번부터 세. 1번 칸은 무엇이지?",
            "1번 칸은 0이야."
          ],
          "solution": "False"
        },
        "coach": "Unit 7의 리스트 번호를 다시 써요. 1번 칸은 두 번째 값이에요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Back to Zero",
        "goal": "연속 기록을 0으로 되돌리기",
        "explain": "streak += 1 adds one more heads. streak = 0 starts the count again.",
        "example": "streak = 2\nstreak = 0\nprint(streak)",
        "predicts": [
          {
            "code": "streak = 0\nstreak += 1\nstreak += 1\nprint(streak)",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "앞면 두 번 뒤에 뒷면이 나왔어. 가운데 줄만 고쳐서 0이 나오게 해 봐.",
          "code": "streak = 2\nstreak += 1\nprint(streak)",
          "inputs": [],
          "expected": "0",
          "hints": [
            "뒷면이 나오면 연속 기록은 처음부터야.",
            "streak = 0으로 바꿔."
          ],
          "solution": "streak = 2\nstreak = 0\nprint(streak)"
        },
        "coach": "+= 1은 하나 더하기, = 0은 새로 시작하기예요. 이 차이가 오늘의 핵심이에요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Keep the Best",
        "goal": "더 큰 기록이 나오면 최고 기록 바꾸기",
        "explain": "If the new number is bigger than best, put it in best. max does the same job in one line.",
        "example": "best = 2\nif 3 > best:\n    best = 3\nprint(best)",
        "predicts": [
          {
            "code": "best = 4\nif 3 > best:\n    best = 3\nprint(best)",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "max로 해 봐. 무엇이 나올까?",
          "code": "best = 2\nbest = max(best, 5)\nprint(best)",
          "inputs": [],
          "expected": "5",
          "hints": [
            "max는 둘 중 큰 값을 골라.",
            "2와 5 중 큰 값이야."
          ],
          "solution": "5"
        },
        "coach": "Unit 7의 '가장 큰 값 기억하기'와 같아요. 도전의 max(best, 5)는 미션 b에서 그대로 써요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Flip Random Coins",
        "goal": "seed로 같은 동전 던지기 다시 보기 · 예제 결과를 보고 예측해",
        "explain": "random.randint(0, 1) gives 0 or 1. With the same seed, you get the same flips again.",
        "example": "import random\nrandom.seed(1)\nfor i in range(3):\n    print(random.randint(0, 1))",
        "predicts": [
          {
            "code": "import random\nrandom.seed(1)\nprint(random.randint(0, 1))",
            "inputs": [],
            "expected": "0"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "처음 두 번의 동전을 더하면?",
          "code": "import random\nrandom.seed(1)\nflips = [random.randint(0, 1), random.randint(0, 1)]\nprint(sum(flips))",
          "inputs": [],
          "expected": "0",
          "hints": [
            "예제의 첫 두 결과를 봐.",
            "0과 0을 더해."
          ],
          "solution": "0"
        },
        "coach": "Unit 8의 seed처럼 같은 seed면 같은 결과(0, 0, 1)가 나와요. 예제 결과를 보고 예측하는 레벨이에요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Count the Heads",
        "goal": "앞면 수를 더해서 세기",
        "explain": "Heads is 1 and tails is 0, so adding all the flips counts the heads.",
        "example": "heads = 0\nfor c in [1, 0, 1]:\n    heads += c\nprint(heads)",
        "predicts": [
          {
            "code": "print(sum([1, 1, 0, 1]))",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "다섯 번 던졌어. heads는?",
          "code": "heads = 0\nfor c in [1, 1, 0, 1, 1]:\n    heads += c\nprint(heads)",
          "inputs": [],
          "expected": "4",
          "hints": [
            "0을 더해도 그대로야.",
            "1이 네 개야."
          ],
          "solution": "4"
        },
        "coach": "앞면을 1로 정했기 때문에 더하기만 해도 앞면 수가 돼요. sum과 같은 일이에요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Streak Tracker",
        "goal": "앞면이면 1 더하고 뒷면이면 0으로 되돌리기",
        "intro": "c가 1이면 streak에 1을 더하고, 0이면 streak = 0으로 돌아가. streak이 어떻게 바뀌는지 따라가 봐.",
        "code": "streak = 0\nfor c in [1, 0, 1]:\n    if c == 1:\n        streak += 1\n    else:\n        streak = 0\nprint(streak)",
        "inputs": [],
        "expected": "1",
        "trace": [
          {
            "line": 1,
            "vars": {
              "streak": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "streak": "0",
              "c": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "streak": "0",
              "c": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "streak": "1",
              "c": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "streak": "1",
              "c": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "streak": "1",
              "c": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "streak": "0",
              "c": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "streak": "0",
              "c": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "streak": "0",
              "c": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "streak": "1",
              "c": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 7,
            "vars": {
              "streak": "1",
              "c": "1"
            },
            "output": "1",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 1, 1, 0, 1, 1이야. 마지막 streak은?",
          "code": "streak = 0\nfor c in [1, 1, 0, 1, 1]:\n    if c == 1:\n        streak += 1\n    else:\n        streak = 0\nprint(streak)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "0에서 한 번 0으로 돌아가.",
            "그 뒤로 1이 두 번 나와."
          ],
          "solution": "2"
        },
        "coach": "L4의 두 가지 줄(+= 1과 = 0)을 if/else로 나눠 썼어요. 뒷면에서 0으로 떨어지는 순간을 물어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Best So Far",
        "goal": "더 긴 기록이 나올 때만 최고 기록 바꾸기",
        "intro": "streak이 best보다 클 때만 best를 바꿔. best가 언제 바뀌는지 따라가 봐.",
        "code": "best = 1\nfor streak in [2, 1, 3]:\n    if streak > best:\n        best = streak\nprint(best)",
        "inputs": [],
        "expected": "3",
        "trace": [
          {
            "line": 1,
            "vars": {
              "best": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "best": "1",
              "streak": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "best": "1",
              "streak": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "best": "2",
              "streak": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "best": "2",
              "streak": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "best": "2",
              "streak": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "best": "2",
              "streak": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "best": "2",
              "streak": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "best": "3",
              "streak": "3"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "best": "3",
              "streak": "3"
            },
            "output": "3",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "기록이 3, 5, 4로 나왔어. best는?",
          "code": "best = 1\nfor streak in [3, 5, 4]:\n    if streak > best:\n        best = streak\nprint(best)",
          "inputs": [],
          "expected": "5",
          "hints": [
            "4는 5보다 크지 않아.",
            "가장 큰 기록이 남아."
          ],
          "solution": "5"
        },
        "coach": "L5의 최고 기록 갱신을 반복했어요. 1이 나왔을 때 best가 그대로인 순간을 봐 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Coin Lab",
        "goal": "빠진 쌍점을 고치고, 연속 기록을 0으로 되돌리는 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Missing Colon",
            "guide": "연속 앞면을 세는데 SyntaxError가 나. 에러가 가리키는 줄을 L8과 비교해 봐.",
            "code": "streak = 0\nfor c in [1, 1, 0, 1]:\n    if c == 1\n        streak += 1\n    else:\n        streak = 0\nprint(streak)",
            "inputs": [],
            "expected": "1",
            "hints": [
              "if 줄 끝에는 무엇이 있어야 하지?",
              "if c == 1 끝에 :를 붙여."
            ],
            "solution": "streak = 0\nfor c in [1, 1, 0, 1]:\n    if c == 1:\n        streak += 1\n    else:\n        streak = 0\nprint(streak)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Reset the Streak",
            "guide": "일곱 번 던진 기록에서 최고 연속 앞면을 찾아. 빈칸(___) 줄에 뒷면일 때 연속 기록을 되돌리는 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "streak = 0\nbest = 0\nfor c in [1, 1, 0, 1, 1, 1, 0]:\n    if c == 1:\n        streak += 1\n        best = max(best, streak)\n    else:\n        ___\nprint(best)",
            "inputs": [],
            "expected": "3",
            "hints": [
              "뒷면이 나오면 연속 기록이 어떻게 돼야 하지? L4를 떠올려 봐.",
              "streak = ___ 모양이야."
            ],
            "solution": "streak = 0\nbest = 0\nfor c in [1, 1, 0, 1, 1, 1, 0]:\n    if c == 1:\n        streak += 1\n        best = max(best, streak)\n    else:\n        streak = 0\nprint(best)"
          }
        ],
        "celebrate": "실험 성공! 1, 1, 0, 1, 1, 1, 0에서 최고 연속 앞면은 3이야. 수학 2번의 답과 같지?",
        "coach": "a는 실제로 SyntaxError가 나요. b는 짧은 한 줄(streak = 0)만 쓰면 돼요. 빈칸을 비우면 최고 기록이 3이 아니게 나와요."
      }
    ]
  },
  {
    "id": "unit25",
    "number": 25,
    "title": "Two-Dice Race",
    "titleKo": "주사위 2개 필승법",
    "subject": "Chance & Math",
    "concepts": [
      "adding two dice",
      "every pair of dice",
      "three rules with or",
      "rolling two dice",
      "comparing counts"
    ],
    "theme": {
      "main": "#2a1446",
      "accent": "#c9a2ff",
      "soft": "#3f2166"
    },
    "words": {
      "bet": [
        "to guess which one will happen",
        "내기하다, 걸다"
      ],
      "possible": [
        "able to happen",
        "가능한"
      ],
      "tally": [
        "to count by keeping marks",
        "세어 기록하다"
      ],
      "versus": [
        "against",
        "대(對), ~와 맞서는"
      ],
      "wins": [
        "is the best, comes first",
        "이기다"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Best, Count, Grid",
        "goal": "최고 기록, 딕셔너리 개수, 격자 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit24",
            "code": "best = 3\nbest = max(best, 2)\nprint(best)",
            "inputs": [],
            "expected": "3"
          },
          {
            "kind": "predict",
            "from": "unit19",
            "code": "counts = {1: 0, 2: 0}\ncounts[2] += 1\nprint(counts)",
            "inputs": [],
            "expected": "{1: 0, 2: 1}"
          },
          {
            "kind": "order",
            "from": "unit17",
            "prompt": "줄마다 칸을 하나씩 보여 주게 놓아 봐. 안쪽으로 들어갈수록 → 를 더 눌러 줘.",
            "lines": [
              {
                "text": "grid = [[1, 2], [3, 4]]",
                "indent": 0
              },
              {
                "text": "for row in grid:",
                "indent": 0
              },
              {
                "text": "for x in row:",
                "indent": 1
              },
              {
                "text": "print(x)",
                "indent": 2
              }
            ],
            "inputs": [],
            "expected": "1\n2\n3\n4"
          }
        ],
        "coach": "세 번째 문제의 반복 안 반복으로 오늘 주사위 두 개의 모든 짝을 만들어요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Which Total Wins?",
        "goal": "주사위 두 개의 합 중 7이 가장 자주 나오는 이유 찾기",
        "paragraphs": [
          "Roll two dice and add the numbers. The smallest total is 2, and the biggest is 12. So there are 11 possible totals. If you had to bet on one total, which would you pick? Many people think every total is just as likely.",
          "Let's count the ways. A total of 2 happens only one way: 1 and 1. But a total of 7 can happen six ways: 1 and 6, 2 and 5, 3 and 4, 4 and 3, 5 and 2, and 6 and 1. Seven has the most ways of all.",
          "Counting ways is one way to check. Another way is to test it. Python can roll two dice 600 times, add them, and count how often each total shows up. If seven really has the most ways, it should show up the most."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "Why some dice totals come up more",
            "How to make dice",
            "How to play cards"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "11",
            "note": "두 주사위 합으로 나올 수 있는 값의 개수"
          },
          {
            "number": "7",
            "note": "만드는 방법이 가장 많은 합"
          },
          {
            "number": "600",
            "note": "실험에서 주사위 두 개를 던지는 횟수"
          }
        ],
        "keySentences": [
          "Many people think every total is just as likely.",
          "Seven has the most ways of all.",
          "If seven really has the most ways, it should show up the most."
        ],
        "keyReasons": [
          "많은 사람이 하는 착각이야. 오늘 실험으로 확인해.",
          "합 7을 만드는 방법이 6가지로 가장 많아.",
          "방법 수로 예상한 것을 실험으로 확인하는 거야. 미션에서 직접 해 봐."
        ],
        "coach": "3과 4, 4와 3은 다른 방법으로 세요. 주사위 두 개를 다른 색이라고 생각하면 이해가 쉬워요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Count the Ways",
        "goal": "두 주사위로 합을 만드는 방법 세기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "How many ways can two dice make a total of 2?",
            "answers": [
              "1"
            ],
            "hint": "두 주사위가 모두 몇이어야 할까?"
          },
          {
            "id": "q2",
            "prompt": "How many ways can two dice make a total of 7?",
            "answers": [
              "6"
            ],
            "hint": "글 2문단에 나온 방법을 세어 봐.",
            "wrongHints": {
              "3": "3과 4, 4와 3처럼 순서가 다르면 다른 방법으로 세."
            }
          },
          {
            "id": "q3",
            "prompt": "A total of 7 has how many times as many ways as a total of 2?",
            "answers": [
              "6"
            ],
            "hint": "7의 방법 수를 2의 방법 수로 나눠 봐."
          },
          {
            "id": "q4",
            "prompt": "Each die has 6 sides. How many pairs can two dice make?",
            "answers": [
              "36"
            ],
            "hint": "첫 주사위 6가지마다 둘째 주사위가 6가지야.",
            "wrongHints": {
              "12": "6 + 6이 아니라 6 × 6이야."
            }
          },
          {
            "id": "q5",
            "prompt": "How many ways can two dice make a total of 12?",
            "answers": [
              "1"
            ],
            "hint": "두 주사위가 모두 몇이어야 할까?"
          }
        ],
        "coach": "4번에서 12를 쓰면 더하기로 생각한 거예요. 화면이 6 × 6이라고 알려 줘요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Add Two Dice",
        "goal": "두 주사위 눈을 더하기",
        "explain": "Add the two numbers to get the total.",
        "example": "d1 = 3\nd2 = 4\nprint(d1 + d2)",
        "predicts": [
          {
            "code": "d1 = 6\nd2 = 6\nprint(d1 + d2)",
            "inputs": [],
            "expected": "12"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이 합은 7일까? True나 False로 답해.",
          "code": "d1 = 1\nd2 = 1\nprint(d1 + d2 == 7)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "먼저 1 + 1을 구해 봐.",
            "2는 7이 아니라서 False야."
          ],
          "solution": "False"
        },
        "coach": "가장 큰 합 12와 가장 작은 합 2를 확인해요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Every Pair",
        "goal": "반복 안 반복으로 모든 짝의 합 보기",
        "explain": "The outside loop picks the first die, and the inside loop picks the second die.",
        "example": "for d1 in [1, 2]:\n    for d2 in [1, 2]:\n        print(d1 + d2)",
        "predicts": [
          {
            "code": "for d1 in [1, 2]:\n    for d2 in [5, 6]:\n        print(d1 + d2)",
            "inputs": [],
            "expected": "6\n7\n7\n8"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "합이 7인지 하나씩 물어봐. 무엇이 나올까?",
          "code": "for d1 in [3, 4]:\n    for d2 in [3, 4]:\n        print(d1 + d2 == 7)",
          "inputs": [],
          "expected": "False\nTrue\nTrue\nFalse",
          "hints": [
            "3+3, 3+4, 4+3, 4+4 순서야.",
            "7인 것은 가운데 두 개야."
          ],
          "solution": "False\nTrue\nTrue\nFalse"
        },
        "coach": "Unit 13과 Unit 17의 반복 안 반복이에요. 예제에서 합 3이 두 번 나오는 게 '3과 4, 4와 3'을 따로 세는 이유예요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Three Rules with or",
        "goal": "or를 두 번 써서 세 가지 중 하나인지 확인하기",
        "explain": "You can use or more than once. The answer is True if any rule is True.",
        "example": "s = 7\nprint(s == 6 or s == 7 or s == 8)",
        "predicts": [
          {
            "code": "s = 2\nprint(s == 6 or s == 7 or s == 8)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "양 끝의 합일까? 무엇이 나올까?",
          "code": "s = 12\nprint(s == 2 or s == 12)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "12 == 12는 True일까?",
            "하나가 True라서 True야."
          ],
          "solution": "True"
        },
        "coach": "Unit 21의 or를 세 개로 늘렸어요. 6, 7, 8은 자주 나오는 가운데 합이에요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Roll Two Dice",
        "goal": "seed로 주사위 두 개 굴리기 · 예제 결과를 보고 예측해",
        "explain": "Call random.randint(1, 6) two times to roll two dice, then add them.",
        "example": "import random\nrandom.seed(1)\nprint(random.randint(1, 6) + random.randint(1, 6))",
        "predicts": [
          {
            "code": "import random\nrandom.seed(1)\nprint(random.randint(1, 6))",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "첫 주사위에 둘째 주사위를 더하면 7일까?",
          "code": "import random\nrandom.seed(1)\nd1 = random.randint(1, 6)\nprint(d1 + random.randint(1, 6) == 7)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "seed(1)이면 예제와 같은 합이 나와.",
            "예제의 합이 7이었지?"
          ],
          "solution": "True"
        },
        "coach": "seed(1)이면 첫 주사위는 2, 둘째는 5예요. 예측은 첫 주사위만 굴리는 거예요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Compare the Counts",
        "goal": "딕셔너리에 센 개수를 비교하기",
        "explain": "Keep a count for each total in a dictionary. Then compare the counts.",
        "example": "counts = {2: 0, 7: 0}\ncounts[7] += 1\nprint(counts[7] > counts[2])",
        "predicts": [
          {
            "code": "counts = {2: 0, 7: 0}\ncounts[2] += 1\nprint(counts)",
            "inputs": [],
            "expected": "{2: 1, 7: 0}"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "7이 2보다 몇 번 더 나왔을까?",
          "code": "counts = {2: 1, 7: 3}\nprint(counts[7] - counts[2])",
          "inputs": [],
          "expected": "2",
          "hints": [
            "7은 3번, 2는 1번이야.",
            "3 - 1이야."
          ],
          "solution": "2"
        },
        "coach": "Unit 19의 딕셔너리 개수 세기예요. 숫자를 이름표로 쓸 수 있어요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Count the Sevens",
        "goal": "짝마다 합이 7인지 세기",
        "intro": "pair는 주사위 두 개의 짝이야. pair[0] + pair[1]이 7이면 sevens가 1 늘어.",
        "code": "sevens = 0\nfor pair in [[1, 6], [2, 3], [4, 3]]:\n    if pair[0] + pair[1] == 7:\n        sevens += 1\nprint(sevens)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "sevens": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "sevens": "0",
              "pair": "[1, 6]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "sevens": "0",
              "pair": "[1, 6]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "sevens": "1",
              "pair": "[1, 6]"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "sevens": "1",
              "pair": "[2, 3]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "sevens": "1",
              "pair": "[2, 3]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "sevens": "1",
              "pair": "[4, 3]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "sevens": "1",
              "pair": "[4, 3]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "sevens": "2",
              "pair": "[4, 3]"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "sevens": "2",
              "pair": "[4, 3]"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "새 짝 세 개야. sevens는?",
          "code": "sevens = 0\nfor pair in [[3, 4], [5, 2], [6, 6]]:\n    if pair[0] + pair[1] == 7:\n        sevens += 1\nprint(sevens)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "3+4, 5+2, 6+6을 구해 봐.",
            "7인 짝이 두 개야."
          ],
          "solution": "2"
        },
        "coach": "Unit 17의 [ ][ ] 꺼내기와 Unit 9의 개수 세기를 합쳤어요. 2+3은 7이 아니라서 그대로인 순간을 봐 주세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Tally the Totals",
        "goal": "딕셔너리로 합마다 개수 세기",
        "intro": "s가 나올 때마다 counts[s]가 1씩 늘어. 마지막에 7의 개수를 ans에 담아.",
        "code": "counts = {6: 0, 7: 0}\nfor s in [7, 6, 7]:\n    counts[s] += 1\nans = counts[7]\nprint(ans)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "counts": "{6: 0, 7: 0}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{6: 0, 7: 0}",
              "s": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "counts": "{6: 0, 7: 1}",
              "s": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{6: 0, 7: 1}",
              "s": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "counts": "{6: 1, 7: 1}",
              "s": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "counts": "{6: 1, 7: 1}",
              "s": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "counts": "{6: 1, 7: 2}",
              "s": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "counts": "{6: 1, 7: 2}",
              "s": "7",
              "ans": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "counts": "{6: 1, 7: 2}",
              "s": "7",
              "ans": "2"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 7, 7, 6, 7이야. ans는?",
          "code": "counts = {6: 0, 7: 0}\nfor s in [7, 7, 6, 7]:\n    counts[s] += 1\nans = counts[7]\nprint(ans)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "7이 몇 번 나왔지?",
            "7이 세 번이야."
          ],
          "solution": "3"
        },
        "coach": "Unit 19의 딕셔너리 세기와 같아요. 딕셔너리가 바뀌는 줄은 화면에서 지켜보기만 하고, s와 ans를 예측해요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The 600-Roll Test",
        "goal": "주사위 굴리는 줄을 고치고, 둘째 주사위를 직접 채우기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "One Big Die",
            "guide": "주사위 두 개의 합을 600번 굴려 7을 세려는데 51이 나와. 에러는 없어. 주사위를 굴리는 줄을 확인해 봐.",
            "code": "import random\nrandom.seed(1)\nsevens = 0\nfor i in range(600):\n    s = random.randint(2, 12)\n    if s == 7:\n        sevens += 1\nprint(sevens)",
            "inputs": [],
            "expected": "93",
            "hints": [
              "randint(2, 12)는 주사위 두 개를 더한 것과 같을까?",
              "s = random.randint(1, 6) + ___ 모양으로 고쳐."
            ],
            "solution": "import random\nrandom.seed(1)\nsevens = 0\nfor i in range(600):\n    s = random.randint(1, 6) + random.randint(1, 6)\n    if s == 7:\n        sevens += 1\nprint(sevens)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Two Versus Seven",
            "guide": "합 2와 합 7이 각각 몇 번 나오는지 세어 봐. 빈칸(___)에 둘째 주사위를 굴리는 코드를 써. 같은 줄 앞부분을 보고 따라 써도 돼. 빈칸을 먼저 채우고 실행해.",
            "code": "import random\nrandom.seed(1)\ncounts = {2: 0, 7: 0}\nfor i in range(600):\n    s = random.randint(1, 6) + ___\n    if s in counts:\n        counts[s] += 1\nprint(counts[7], counts[2])",
            "inputs": [],
            "expected": "93 14",
            "hints": [
              "둘째 주사위도 첫째와 똑같이 굴려.",
              "random.randint(1, ___)를 하나 더 써."
            ],
            "solution": "import random\nrandom.seed(1)\ncounts = {2: 0, 7: 0}\nfor i in range(600):\n    s = random.randint(1, 6) + random.randint(1, 6)\n    if s in counts:\n        counts[s] += 1\nprint(counts[7], counts[2])"
          }
        ],
        "celebrate": "실험 성공! 600번 중 7은 93번, 2는 14번 나왔어. 방법 수는 6배인데, 실험에서도 7이 훨씬 많이 나왔지?",
        "coach": "a의 randint(2, 12)는 모든 합이 똑같이 잘 나오는 가짜 주사위예요. 그래서 7이 51번밖에 안 나와요. b의 93과 14는 랜덤이라 정확히 6배는 아니지만 차이가 크다는 게 핵심이에요."
      }
    ]
  },
  {
    "id": "unit26",
    "number": 26,
    "title": "Grid Walker",
    "titleKo": "로봇 청소기 경로",
    "subject": "Robots & Maps",
    "concepts": [
      "starting square",
      "moving right: c += 1",
      "moving down: r += 1",
      "a string of commands",
      "stopping at the edge"
    ],
    "theme": {
      "main": "#14324a",
      "accent": "#8fd3ff",
      "soft": "#1f4866"
    },
    "words": {
      "bread": [
        "a food made from flour and baked",
        "빵"
      ],
      "clean": [
        "to make something not dirty",
        "청소하다, 깨끗한"
      ],
      "cleaner": [
        "a machine that cleans",
        "청소기"
      ],
      "cleans": [
        "makes something not dirty",
        "청소하다"
      ],
      "collector": [
        "someone who gathers things",
        "모으는 사람(것)"
      ],
      "command": [
        "an order that tells what to do",
        "명령"
      ],
      "commands": [
        "orders that tell what to do",
        "명령들"
      ],
      "drive": [
        "to move along like a car",
        "(차처럼) 움직이다, 달리다"
      ],
      "edge": [
        "the end or side of something",
        "가장자리, 끝"
      ],
      "floor": [
        "the part of a room you walk on",
        "바닥"
      ],
      "paint": [
        "to put color on something",
        "칠하다"
      ],
      "rd": [
        "the commands right and down",
        "오른쪽·아래 명령(RD)"
      ],
      "robot": [
        "a machine that can move and do jobs",
        "로봇"
      ],
      "robot's": [
        "belonging to the robot",
        "로봇의"
      ],
      "wall": [
        "the side of a room",
        "벽"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Squares and Rules",
        "goal": "격자 칸 읽기, and 규칙, for 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit17",
            "code": "grid = [[3, 9], [7, 2]]\nprint(grid[1][0])",
            "inputs": [],
            "expected": "7"
          },
          {
            "kind": "predict",
            "from": "unit21",
            "code": "n = 12\nprint(n >= 6 and n <= 25)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "order",
            "from": "unit4",
            "prompt": "1부터 3까지 보여 주게 놓아 봐. 보여 주는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "for i in range(1, 4):",
                "indent": 0
              },
              {
                "text": "print(i)",
                "indent": 1
              }
            ],
            "inputs": [],
            "expected": "1\n2\n3"
          }
        ],
        "coach": "첫 문제처럼 줄 번호를 먼저, 칸 번호를 나중에 써요. 오늘은 그 번호를 바꿔 가며 로봇을 움직여요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Robot Cleaner",
        "goal": "로봇이 R과 D 명령에 따라 줄 번호와 칸 번호 중 무엇을 바꾸는지 찾기",
        "paragraphs": [
          "A small robot cleans a room that is drawn as a grid. It always starts in the top left square. That square is row 0, column 0. Some squares have coins on the floor, and the robot picks them up as it moves.",
          "The robot only knows two commands. R means move one square to the right, so the column number grows by 1. D means move one square down, so the row number grows by 1. A list of commands like RD tells the robot where to go.",
          "The robot must not drive into the wall. The room has only a few columns, so the robot checks the column number before it moves right. If the next square is outside the room, it stays where it is."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How a robot follows moving commands",
            "How to bake bread",
            "How to paint a wall"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "0",
            "note": "로봇이 출발하는 줄 번호와 칸 번호"
          },
          {
            "number": "1",
            "note": "명령 하나에 바뀌는 번호의 크기"
          },
          null
        ],
        "keySentences": [
          "It always starts in the top left square.",
          "R means move one square to the right, so the column number grows by 1.",
          "The robot must not drive into the wall."
        ],
        "keyReasons": [
          "출발 칸은 늘 (0번 줄, 0번 칸)이야.",
          "R은 칸 번호 c를, D는 줄 번호 r을 1씩 키워.",
          "방을 벗어나지 않게 번호를 먼저 확인해야 해."
        ],
        "coach": "로봇 청소기는 가상 설정이에요. 오른쪽과 아래로만 움직여서 번호가 늘 0 이상이에요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Where Is the Robot?",
        "goal": "명령을 따라 줄 번호와 칸 번호 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "The robot starts at row 0, column 0. It follows R, R, D. What is its column number now?",
            "answers": [
              "2"
            ],
            "hint": "R만 칸 번호를 바꿔. R이 몇 번이지?",
            "wrongHints": {
              "3": "D는 칸 번호가 아니라 줄 번호를 바꿔. R만 세어 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "After R, R, D, what is its row number?",
            "answers": [
              "1"
            ],
            "hint": "D만 줄 번호를 바꿔.",
            "wrongHints": {
              "2": "줄(r)은 아래(D)로 갈 때만 커져. R은 칸(c)이야."
            }
          },
          {
            "id": "q3",
            "prompt": "A row has 3 squares: columns 0, 1 and 2. The robot starts at column 0. How many times can it move right?",
            "answers": [
              "2"
            ],
            "hint": "0번에서 2번까지 가려면 몇 칸 움직여야 할까?",
            "wrongHints": {
              "3": "0번 칸에서 출발하니까 2번만 움직이면 끝이야."
            }
          },
          {
            "id": "q4",
            "prompt": "The coins on the robot's path are 4, 6 and 5. How many coins does it pick up?",
            "answers": [
              "15"
            ],
            "hint": "세 수를 더해 봐."
          },
          {
            "id": "q5",
            "prompt": "A room has 3 rows and 4 columns. How many squares does it have?",
            "answers": [
              "12"
            ],
            "hint": "줄 수와 칸 수를 곱해 봐.",
            "wrongHints": {
              "7": "더하는 게 아니라 3 × 4야."
            }
          }
        ],
        "coach": "1번과 2번은 R과 D가 각각 어떤 번호를 바꾸는지 구별하는 문제예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "The Start Square",
        "goal": "r과 c로 칸 하나 꺼내기",
        "explain": "r is the row number and c is the column number. grid[r][c] is the square where the robot is.",
        "example": "grid = [[5, 2], [3, 8]]\nr = 0\nc = 0\nprint(grid[r][c])",
        "predicts": [
          {
            "code": "grid = [[5, 2], [3, 8]]\nr = 1\nc = 0\nprint(grid[r][c])",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번에는 1번 줄 1번 칸이야. 무엇이 나올까?",
          "code": "grid = [[5, 2], [3, 8]]\nr = 1\nc = 1\nprint(grid[r][c])",
          "inputs": [],
          "expected": "8",
          "hints": [
            "1번 줄은 [3, 8]이야.",
            "그 줄의 1번 칸은 8이야."
          ],
          "solution": "8"
        },
        "coach": "Unit 17의 grid[줄][칸]에 숫자 대신 r, c 상자를 넣었어요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Move Right",
        "goal": "c += 1로 오른쪽 칸으로 가기",
        "explain": "Moving right adds 1 to the column number c.",
        "example": "grid = [[5, 2], [3, 8]]\nc = 0\nc += 1\nprint(grid[0][c])",
        "predicts": [
          {
            "code": "grid = [[5, 2], [3, 8]]\nc = 0\nc += 1\nprint(grid[1][c])",
            "inputs": [],
            "expected": "8"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "오른쪽으로 두 번 가면 c는?",
          "code": "c = 0\nc += 1\nc += 1\nprint(c)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "한 번에 1씩 커져.",
            "0, 1, 2야."
          ],
          "solution": "2"
        },
        "coach": "줄 번호는 그대로이고 칸 번호만 커져요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Move Down",
        "goal": "r += 1로 아래 칸으로 가기",
        "explain": "Moving down adds 1 to the row number r.",
        "example": "grid = [[5, 2], [3, 8]]\nr = 0\nr += 1\nprint(grid[r][0])",
        "predicts": [
          {
            "code": "grid = [[5, 2], [3, 8]]\nr = 0\nr += 1\nprint(grid[r][1])",
            "inputs": [],
            "expected": "8"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "로봇이 아래로 내려가야 하는데 오른쪽으로 갔어. 한 글자만 고쳐서 3이 나오게 해 봐.",
          "code": "grid = [[5, 2], [3, 8]]\nr = 0\nc = 0\nc += 1\nprint(grid[r][c])",
          "inputs": [],
          "expected": "3",
          "hints": [
            "아래로 가면 어떤 번호가 바뀌지?",
            "c += 1을 r += 1로 바꿔."
          ],
          "solution": "grid = [[5, 2], [3, 8]]\nr = 0\nc = 0\nr += 1\nprint(grid[r][c])"
        },
        "coach": "도전은 r과 c를 헷갈리지 않는 연습이에요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "A List of Commands",
        "goal": "명령 문자열을 한 글자씩 읽기",
        "explain": "A for loop over a string gives you one letter at a time, so the robot reads one command at a time.",
        "example": "for m in \"RD\":\n    print(m)",
        "predicts": [
          {
            "code": "for m in \"DRR\":\n    print(m)",
            "inputs": [],
            "expected": "D\nR\nR"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "명령이 몇 개일까?",
          "code": "print(len(\"RDRD\"))",
          "inputs": [],
          "expected": "4",
          "hints": [
            "글자 하나가 명령 하나야.",
            "R, D, R, D 네 개야."
          ],
          "solution": "4"
        },
        "coach": "Unit 6에서 글자를 하나씩 꺼낸 것과 같아요. 명령 문자열의 길이가 곧 명령 개수예요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Stop at the Edge",
        "goal": "벽 앞에서는 움직이지 않기",
        "explain": "Before moving right, check the column number. Move only if the robot is still inside the room.",
        "example": "c = 1\nif c < 2:\n    c += 1\nprint(c)",
        "predicts": [
          {
            "code": "c = 2\nif c < 2:\n    c += 1\nprint(c)",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "세 번 오른쪽으로 가라고 했어. c는 어디서 멈출까?",
          "code": "c = 0\nfor m in \"RRR\":\n    if c < 2:\n        c += 1\nprint(c)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "c가 2가 되면 c < 2는 False야.",
            "세 번째 R은 무시돼."
          ],
          "solution": "2"
        },
        "coach": "칸이 0, 1, 2 세 개인 방이에요. c가 2면 더 갈 곳이 없어서 그대로예요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Follow RD",
        "goal": "R과 D 명령으로 줄과 칸 번호 따라가기",
        "intro": "m이 R이면 c를, 아니면 r을 1 늘려. r과 c가 언제 바뀌는지 따라가 봐.",
        "code": "r = 0\nc = 0\nfor m in \"RD\":\n    if m == \"R\":\n        c += 1\n    else:\n        r += 1\nprint(r, c)",
        "inputs": [],
        "expected": "1 1",
        "trace": [
          {
            "line": 1,
            "vars": {
              "r": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "r": "0",
              "c": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "r": "0",
              "c": "0",
              "m": "R"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "r": "0",
              "c": "0",
              "m": "R"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "r": "0",
              "c": "1",
              "m": "R"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "r": "0",
              "c": "1",
              "m": "D"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "r": "0",
              "c": "1",
              "m": "D"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "r": "1",
              "c": "1",
              "m": "D"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "r": "1",
              "c": "1",
              "m": "D"
            },
            "output": "1 1",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "명령이 DDR이면?",
          "code": "r = 0\nc = 0\nfor m in \"DDR\":\n    if m == \"R\":\n        c += 1\n    else:\n        r += 1\nprint(r, c)",
          "inputs": [],
          "expected": "2 1",
          "hints": [
            "D가 두 번, R이 한 번이야.",
            "r은 2, c는 1이야."
          ],
          "solution": "2 1"
        },
        "coach": "L4, L5의 이동과 Unit 3의 if/else를 합쳤어요. 출력 1 1은 줄 번호와 칸 번호예요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Coin Collector",
        "goal": "칸을 하나씩 지나며 코인 모으기",
        "intro": "c가 0, 1, 2로 바뀌면서 그 칸의 코인을 coins에 더해.",
        "code": "grid = [[4, 6, 5]]\ncoins = 0\nfor c in [0, 1, 2]:\n    coins += grid[0][c]\nprint(coins)",
        "inputs": [],
        "expected": "15",
        "trace": [
          {
            "line": 1,
            "vars": {
              "grid": "[[4, 6, 5]]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "0",
              "c": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "4",
              "c": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "4",
              "c": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "10",
              "c": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "10",
              "c": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "15",
              "c": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "grid": "[[4, 6, 5]]",
              "coins": "15",
              "c": "2"
            },
            "output": "15",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "코인이 3, 7, 2면 coins는?",
          "code": "grid = [[3, 7, 2]]\ncoins = 0\nfor c in [0, 1, 2]:\n    coins += grid[0][c]\nprint(coins)",
          "inputs": [],
          "expected": "12",
          "hints": [
            "세 칸을 모두 더해.",
            "3 + 7 + 2야."
          ],
          "solution": "12"
        },
        "coach": "Unit 5의 누적에 grid[0][c]를 썼어요. c가 칸 번호라는 걸 짚어 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Clean the Room",
        "goal": "벽을 넘는 에러를 고치고, 아래로 가는 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Into the Wall",
            "guide": "로봇이 오른쪽으로 가며 코인을 줍는데 IndexError가 나. 칸은 0, 1, 2번까지만 있어. 어떤 조건이 로봇을 벽 밖으로 보냈을까?",
            "code": "row = [1, 1, 1]\nc = 0\ntotal = row[c]\nfor m in \"RRR\":\n    if c <= 2:\n        c += 1\n        total += row[c]\nprint(total)",
            "inputs": [],
            "expected": "3",
            "hints": [
              "c가 2일 때도 움직이면 c는 몇이 될까?",
              "c <= 2를 c < ___로 고쳐."
            ],
            "solution": "row = [1, 1, 1]\nc = 0\ntotal = row[c]\nfor m in \"RRR\":\n    if c < 2:\n        c += 1\n        total += row[c]\nprint(total)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Go Down",
            "guide": "명령 DDR을 따라 로봇을 움직여. 빈칸(___) 줄에 아래로 한 칸 가는 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "grid = [[2, 5, 1], [4, 6, 3], [1, 8, 9]]\nr = 0\nc = 0\nfor m in \"DDR\":\n    if m == \"R\":\n        c += 1\n    else:\n        ___\nprint(grid[r][c])",
            "inputs": [],
            "expected": "8",
            "hints": [
              "D일 때는 아래 줄로 내려가야 해. 어떤 번호가 커지지?",
              "r += ___ 모양이야."
            ],
            "solution": "grid = [[2, 5, 1], [4, 6, 3], [1, 8, 9]]\nr = 0\nc = 0\nfor m in \"DDR\":\n    if m == \"R\":\n        c += 1\n    else:\n        r += 1\nprint(grid[r][c])"
          }
        ],
        "celebrate": "청소 완료! DDR을 따라가면 2번 줄 1번 칸에 도착하고, 거기엔 8이 있어.",
        "coach": "a는 IndexError(리스트 번호가 너무 큼)가 나는 버그예요. Unit 16의 KeyError와 비슷한 '없는 칸' 에러예요."
      }
    ]
  },
  {
    "id": "unit27",
    "number": 27,
    "title": "Hotspot Finder",
    "titleKo": "보물 레이더",
    "subject": "Maps & Math",
    "concepts": [
      "the sum of a row",
      "is it bigger?",
      "keeping the best with max",
      "a sum for every row",
      "a row by its number"
    ],
    "theme": {
      "main": "#3b1f0a",
      "accent": "#ffb86b",
      "soft": "#5a3214"
    },
    "words": {
      "hotspot": [
        "the place with the most of something",
        "가장 많이 모인 곳"
      ],
      "radar": [
        "a machine that finds things far away",
        "레이더, 탐지기"
      ],
      "scans": [
        "looks over every part",
        "살펴보다, 훑다"
      ],
      "ship": [
        "a big boat",
        "배"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Move, Best, Row",
        "goal": "격자 이동, 최고 기록, 줄 합계 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit26",
            "code": "r = 0\nc = 0\nc += 1\nr += 1\nprint(r, c)",
            "inputs": [],
            "expected": "1 1"
          },
          {
            "kind": "predict",
            "from": "unit24",
            "code": "best = 2\nbest = max(best, 5)\nprint(best)",
            "inputs": [],
            "expected": "5"
          },
          {
            "kind": "order",
            "from": "unit17",
            "prompt": "줄마다 합계를 보여 주게 놓아 봐. 보여 주는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "grid = [[1, 2], [3, 4]]",
                "indent": 0
              },
              {
                "text": "for row in grid:",
                "indent": 0
              },
              {
                "text": "print(sum(row))",
                "indent": 1
              }
            ],
            "inputs": [],
            "expected": "3\n7"
          }
        ],
        "coach": "세 번째 문제의 줄 합계와 두 번째 문제의 최고 기록을 오늘 합쳐요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Treasure Radar",
        "goal": "줄 합계를 비교해서 보물이 가장 많은 줄 번호를 찾는 방법 알기",
        "paragraphs": [
          "A treasure radar scans an island map. The map is a grid, and each square shows how many gems are hidden there. The pirates do not want to dig every square. They only want to dig the row with the most gems.",
          "First, the radar adds up the gems in each row. Then it compares each sum with the best sum so far. If the new sum is bigger, it becomes the new best. This is just like keeping your best streak.",
          "But the pirates need more than the biggest sum. They need to know which row to dig! So the radar also remembers the row number of the best sum. Remember that the first row is row 0."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to find the row with the most gems",
            "How to sail a ship",
            "How to draw a map"
          ],
          "answer": 0
        },
        "numberNotes": [
          null,
          null,
          {
            "number": "0",
            "note": "첫 번째 줄의 번호"
          }
        ],
        "keySentences": [
          "They only want to dig the row with the most gems.",
          "If the new sum is bigger, it becomes the new best.",
          "So the radar also remembers the row number of the best sum."
        ],
        "keyReasons": [
          "모든 칸을 파지 않고 가장 좋은 줄 하나만 고르는 게 목표야.",
          "Unit 24의 최고 기록과 같은 방법이야.",
          "합계만이 아니라 그 줄의 번호도 기억해야 해."
        ],
        "coach": "보물섬은 가상 설정이에요. 합계(얼마나 많은지)와 줄 번호(어디인지)를 구별하는 게 핵심이에요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Which Row?",
        "goal": "줄 합계와 가장 좋은 줄 번호 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "A row has 3, 2 and 4 gems. What is the sum of the row?",
            "answers": [
              "9"
            ],
            "hint": "세 수를 더해 봐."
          },
          {
            "id": "q2",
            "prompt": "The next row has 7, 5 and 2 gems. What is its sum?",
            "answers": [
              "14"
            ],
            "hint": "세 수를 더해 봐."
          },
          {
            "id": "q3",
            "prompt": "The last row has 1, 6 and 3 gems. Which row has the most gems: row 0, row 1 or row 2? Type the row number.",
            "answers": [
              "1"
            ],
            "hint": "세 줄의 합은 9, 14, 10이야.",
            "wrongHints": {
              "2": "파이썬 줄 번호는 0번부터 시작해. 두 번째 줄은 1번이야.",
              "14": "합계가 아니라 줄 번호를 묻고 있어."
            }
          },
          {
            "id": "q4",
            "prompt": "What is the difference between the biggest sum, 14, and the smallest sum, 9?",
            "answers": [
              "5"
            ],
            "hint": "큰 수에서 작은 수를 빼 봐."
          },
          {
            "id": "q5",
            "prompt": "An island has 3 rows with 3 squares each. How many squares are on the island?",
            "answers": [
              "9"
            ],
            "hint": "3 × 3이야.",
            "wrongHints": {
              "6": "3 + 3이 아니라 3 × 3이야."
            }
          }
        ],
        "coach": "3번은 합계(14)가 아니라 줄 번호(1)를 묻는 문제예요. 화면이 둘을 구별하게 도와줘요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Sum of a Row",
        "goal": "한 줄의 보석 합계 구하기",
        "explain": "sum adds up all the numbers in a list. A row of a grid is a list too.",
        "example": "row = [3, 5, 2]\nprint(sum(row))",
        "predicts": [
          {
            "code": "row = [7, 5, 2]\nprint(sum(row))",
            "inputs": [],
            "expected": "14"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "격자에서 0번 줄의 합은?",
          "code": "grid = [[2, 4], [5, 3]]\nprint(sum(grid[0]))",
          "inputs": [],
          "expected": "6",
          "hints": [
            "grid[0]은 [2, 4]야.",
            "2 + 4야."
          ],
          "solution": "6"
        },
        "coach": "Unit 10의 sum과 Unit 17의 줄 꺼내기를 합쳤어요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Is It Bigger?",
        "goal": "새 합계가 최고 기록보다 큰지 확인하기 · True나 False로 답해",
        "explain": "Compare the new sum with the best so far. The answer is True or False.",
        "example": "best = 8\ns = 12\nprint(s > best)",
        "predicts": [
          {
            "code": "best = 14\ns = 10\nprint(s > best)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "같으면 어떻게 될까?",
          "code": "best = 9\ns = 9\nprint(s > best)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "9는 9보다 클까?",
            "같으면 크지 않아서 False야."
          ],
          "solution": "False"
        },
        "coach": "도전은 같은 값은 '더 크지 않다'는 걸 확인해요. 그래서 최고 기록이 바뀌지 않아요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Keep the Best",
        "goal": "max로 최고 기록 바꾸기",
        "explain": "max picks the bigger number, so best = max(best, s) keeps the best sum.",
        "example": "best = 8\nbest = max(best, 12)\nprint(best)",
        "predicts": [
          {
            "code": "best = 14\nbest = max(best, 10)\nprint(best)",
            "inputs": [],
            "expected": "14"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "두 번 비교하면?",
          "code": "best = 0\nbest = max(best, 9)\nbest = max(best, 14)\nprint(best)",
          "inputs": [],
          "expected": "14",
          "hints": [
            "0과 9 중 큰 것, 그다음 그것과 14 중 큰 것.",
            "14가 남아."
          ],
          "solution": "14"
        },
        "coach": "Unit 24에서 쓴 max예요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Every Row",
        "goal": "줄마다 합계 보여 주기",
        "explain": "A for loop over a grid gives one row at a time, so you can find each row's sum.",
        "example": "for row in [[2, 4], [5, 3]]:\n    print(sum(row))",
        "predicts": [
          {
            "code": "for row in [[1, 1], [6, 2], [3, 3]]:\n    print(sum(row))",
            "inputs": [],
            "expected": "2\n8\n6"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "줄 합계가 10보다 큰 줄만 보여 줘. 무엇이 나올까?",
          "code": "for row in [[3, 6], [7, 5]]:\n    if sum(row) > 10:\n        print(sum(row))",
          "inputs": [],
          "expected": "12",
          "hints": [
            "두 줄의 합은 9와 12야.",
            "12만 10보다 커."
          ],
          "solution": "12"
        },
        "coach": "줄마다 sum을 구하는 반복이에요. L8에서 최고 기록과 합쳐요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "A Row by Its Number",
        "goal": "줄 번호 r로 줄 합계 구하기",
        "explain": "grid[r] is the row with number r. sum(grid[r]) is that row's sum.",
        "example": "grid = [[2, 4], [5, 3]]\nr = 1\nprint(sum(grid[r]))",
        "predicts": [
          {
            "code": "grid = [[2, 4], [5, 3]]\nr = 0\nprint(sum(grid[r]))",
            "inputs": [],
            "expected": "6"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "r을 바꿔 가며 두 줄의 합을 보여 줘.",
          "code": "grid = [[2, 4], [5, 3]]\nfor r in range(2):\n    print(r, sum(grid[r]))",
          "inputs": [],
          "expected": "0 6\n1 8",
          "hints": [
            "r은 0, 1이야.",
            "줄 번호와 합계가 함께 나와."
          ],
          "solution": "0 6\n1 8"
        },
        "coach": "L6은 줄을 꺼냈고, L7은 줄 번호를 썼어요. 줄 번호를 알아야 어디를 팔지 말해 줄 수 있어요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "The Biggest Sum",
        "goal": "줄 합계 중 가장 큰 값 찾기",
        "intro": "줄마다 합 s를 구하고, s가 best보다 크면 best를 바꿔.",
        "code": "best = 0\nfor row in [[2, 5], [6, 4]]:\n    s = sum(row)\n    if s > best:\n        best = s\nprint(best)",
        "inputs": [],
        "expected": "10",
        "trace": [
          {
            "line": 1,
            "vars": {
              "best": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "best": "0",
              "row": "[2, 5]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "best": "0",
              "row": "[2, 5]",
              "s": "7"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "best": "0",
              "row": "[2, 5]",
              "s": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "best": "7",
              "row": "[2, 5]",
              "s": "7"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "best": "7",
              "row": "[6, 4]",
              "s": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "best": "7",
              "row": "[6, 4]",
              "s": "10"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "best": "7",
              "row": "[6, 4]",
              "s": "10"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "best": "10",
              "row": "[6, 4]",
              "s": "10"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "best": "10",
              "row": "[6, 4]",
              "s": "10"
            },
            "output": "10",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "줄이 [[5, 5], [3, 4]]이면 best는?",
          "code": "best = 0\nfor row in [[5, 5], [3, 4]]:\n    s = sum(row)\n    if s > best:\n        best = s\nprint(best)",
          "inputs": [],
          "expected": "10",
          "hints": [
            "두 줄의 합은 10과 7이야.",
            "7은 10보다 크지 않아."
          ],
          "solution": "10"
        },
        "coach": "L4의 비교와 L6의 줄 합계를 합쳤어요. Unit 24의 최고 기록과 같은 모양이에요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Which Row to Dig",
        "goal": "가장 좋은 줄의 번호 기억하기",
        "intro": "줄 합이 best보다 크면 best와 함께 그 줄 번호 best_r도 바꿔.",
        "code": "grid = [[3, 1], [2, 8]]\nbest = 5\nbest_r = 0\nfor r in [0, 1]:\n    if sum(grid[r]) > best:\n        best = sum(grid[r])\n        best_r = r\nprint(best_r)",
        "inputs": [],
        "expected": "1",
        "trace": [
          {
            "line": 1,
            "vars": {
              "grid": "[[3, 1], [2, 8]]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "5",
              "best_r": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "5",
              "best_r": "0",
              "r": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "5",
              "best_r": "0",
              "r": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "5",
              "best_r": "0",
              "r": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "5",
              "best_r": "0",
              "r": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "10",
              "best_r": "0",
              "r": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 7,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "10",
              "best_r": "1",
              "r": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "grid": "[[3, 1], [2, 8]]",
              "best": "10",
              "best_r": "1",
              "r": "1"
            },
            "output": "1",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "격자가 [[9, 1], [2, 3]]이면 best_r은?",
          "code": "grid = [[9, 1], [2, 3]]\nbest = 5\nbest_r = 0\nfor r in [0, 1]:\n    if sum(grid[r]) > best:\n        best = sum(grid[r])\n        best_r = r\nprint(best_r)",
          "inputs": [],
          "expected": "0",
          "hints": [
            "0번 줄의 합 10이 best 5보다 커.",
            "1번 줄의 합 5는 10보다 작아."
          ],
          "solution": "0"
        },
        "coach": "합계(best)와 줄 번호(best_r)를 함께 기억해요. 출력이 줄 번호라는 걸 짚어 주세요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Find the Hotspot",
        "goal": "부등호 버그를 고치고, 줄 번호를 기억하는 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Never Bigger",
            "guide": "가장 큰 줄 합계를 찾으려는데 0이 나와. 에러는 없어. 비교하는 줄을 확인해 봐.",
            "code": "grid = [[4, 2, 1], [6, 5, 3], [2, 2, 1]]\nbest = 0\nfor row in grid:\n    s = sum(row)\n    if s < best:\n        best = s\nprint(best)",
            "inputs": [],
            "expected": "14",
            "hints": [
              "best는 0에서 시작해. 합계가 0보다 작을 수 있을까?",
              "s < best의 부등호 방향을 바꿔."
            ],
            "solution": "grid = [[4, 2, 1], [6, 5, 3], [2, 2, 1]]\nbest = 0\nfor row in grid:\n    s = sum(row)\n    if s > best:\n        best = s\nprint(best)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Remember the Row",
            "guide": "보물이 가장 많은 줄의 번호를 찾아. 빈칸(___) 줄에 그때의 줄 번호를 best_r에 담는 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "grid = [[3, 2, 4], [7, 5, 2], [1, 6, 3]]\nbest = 0\nbest_r = 0\nfor r in range(3):\n    s = sum(grid[r])\n    if s > best:\n        best = s\n        ___\nprint(best_r)",
            "inputs": [],
            "expected": "1",
            "hints": [
              "더 큰 합계를 찾았으니 그때의 줄 번호를 기억해야 해.",
              "best_r = ___ 모양이야."
            ],
            "solution": "grid = [[3, 2, 4], [7, 5, 2], [1, 6, 3]]\nbest = 0\nbest_r = 0\nfor r in range(3):\n    s = sum(grid[r])\n    if s > best:\n        best = s\n        best_r = r\nprint(best_r)"
          }
        ],
        "celebrate": "보물 레이더 완성! 1번 줄(합 14)을 파면 돼. 수학 3번의 답과 같지?",
        "coach": "a는 에러 없이 0만 나오는 버그예요. b의 정답 1은 합계가 아니라 줄 번호예요."
      }
    ]
  },
  {
    "id": "unit28",
    "number": 28,
    "title": "Bingo Judge",
    "titleKo": "3×3 빙고 판정기",
    "subject": "Games & Math",
    "concepts": [
      "a full row",
      "a column sum",
      "the down-right line",
      "the down-left line",
      "bingo with or"
    ],
    "theme": {
      "main": "#0f3a2a",
      "accent": "#7dffb8",
      "soft": "#18553d"
    },
    "words": {
      "bingo": [
        "a win when your marks fill a line",
        "빙고"
      ],
      "judge": [
        "someone who decides who wins",
        "심판, 판정하다"
      ],
      "simple": [
        "easy, not hard",
        "간단한"
      ],
      "stone": [
        "a small piece used in a board game",
        "돌, 말"
      ],
      "stones": [
        "small pieces used in a board game",
        "돌들"
      ],
      "trick": [
        "a clever way to do something",
        "요령, 비법"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Rows and Rules",
        "goal": "줄 합계, or 규칙, 격자 칸 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit27",
            "code": "grid = [[2, 4], [5, 3]]\nprint(sum(grid[1]))",
            "inputs": [],
            "expected": "8"
          },
          {
            "kind": "predict",
            "from": "unit21",
            "code": "n = 3\nprint(n == 1 or n == 3)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "order",
            "from": "unit17",
            "prompt": "1번 줄 0번 칸을 보여 주게 놓아 봐. 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "grid = [[1, 2], [3, 4]]",
                "indent": 0
              },
              {
                "text": "print(grid[1][0])",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "3"
          }
        ],
        "coach": "오늘은 줄 합계로 빙고를 판정해요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Bingo Judge",
        "goal": "가로·세로·대각선 합이 3이면 빙고라는 규칙 알기",
        "paragraphs": [
          "Two friends play on a board with 3 rows and 3 columns. When you put a stone on a square, it becomes 1. An empty square is 0. You want three of your stones in a line. How can a computer judge who wins?",
          "Here is a simple trick. Add up the three squares in a line. If the sum is 3, all three squares have your stones. That means bingo! A row, a column, or a diagonal can make a bingo.",
          "There are 3 rows and 3 columns, and there are 2 diagonals. So the judge checks 8 lines in all. It uses or, because a win in any one line is enough."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to check for bingo with sums",
            "How to make a board game box",
            "How to count stones in a bag"
          ],
          "answer": 0
        },
        "numberNotes": [
          null,
          {
            "number": "3",
            "note": "한 줄이 빙고가 되는 합"
          },
          {
            "number": "8",
            "note": "확인해야 하는 줄의 개수"
          }
        ],
        "keySentences": [
          "You want three of your stones in a line.",
          "If the sum is 3, all three squares have your stones.",
          "It uses or, because a win in any one line is enough."
        ],
        "keyReasons": [
          "빙고는 같은 돌 세 개가 한 줄에 놓이는 거야.",
          "1을 세 번 더하면 3이야. 그래서 합으로 확인할 수 있어.",
          "한 줄만 빙고여도 이겨. 그래서 or를 써."
        ],
        "coach": "돌이 있으면 1, 없으면 0으로 정한 게 비법이에요. 더하기만으로 판정할 수 있어요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Count the Lines",
        "goal": "빙고가 되는 줄과 합 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "How many lines can make a bingo on a 3 by 3 board?",
            "answers": [
              "8"
            ],
            "hint": "가로, 세로, 대각선을 모두 세어 봐.",
            "wrongHints": {
              "6": "가로 3줄, 세로 3줄 말고 대각선 2줄도 있어."
            }
          },
          {
            "id": "q2",
            "prompt": "A row is 1, 0, 1. What is its sum?",
            "answers": [
              "2"
            ],
            "hint": "세 수를 더해 봐."
          },
          {
            "id": "q3",
            "prompt": "A row has a sum of 2. How many more stones do you need in that row for a bingo?",
            "answers": [
              "1"
            ],
            "hint": "합이 3이 되어야 빙고야.",
            "wrongHints": {
              "3": "이미 돌이 2개 있어. 3이 되려면 몇 개가 더 필요할까?"
            }
          },
          {
            "id": "q4",
            "prompt": "A 3 by 3 board has how many squares?",
            "answers": [
              "9"
            ],
            "hint": "3 × 3이야."
          },
          {
            "id": "q5",
            "prompt": "You have 5 stones on a 3 by 3 board. How many squares are still empty?",
            "answers": [
              "4"
            ],
            "hint": "전체 칸 수에서 빼 봐.",
            "wrongHints": {
              "5": "5는 돌의 개수야. 빈칸은 9에서 빼 봐."
            }
          }
        ],
        "coach": "1번에서 6을 쓰면 대각선을 빠뜨린 거예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "A Full Row",
        "goal": "한 줄의 합이 3인지 확인하기 · True나 False로 답해",
        "explain": "If the sum of a row is 3, every square in that row has a stone.",
        "example": "row = [1, 1, 1]\nprint(sum(row) == 3)",
        "predicts": [
          {
            "code": "row = [1, 0, 1]\nprint(sum(row) == 3)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "합만 보여 주면?",
          "code": "row = [0, 1, 1]\nprint(sum(row))",
          "inputs": [],
          "expected": "2",
          "hints": [
            "== 3이 없으니 합이 그대로 나와.",
            "0 + 1 + 1이야."
          ],
          "solution": "2"
        },
        "coach": "비교가 있으면 True/False, 없으면 숫자가 나와요. Unit 22에서 본 차이예요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "A Column",
        "goal": "세로 한 줄의 합 구하기",
        "explain": "A column uses the same column number in every row.",
        "example": "g = [[1, 0], [1, 0]]\nprint(g[0][0] + g[1][0])",
        "predicts": [
          {
            "code": "g = [[0, 1], [1, 1]]\nprint(g[0][1] + g[1][1])",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "세 줄짜리 세로줄이야. 합은?",
          "code": "g = [[1, 0], [0, 0], [1, 0]]\nprint(g[0][0] + g[1][0] + g[2][0])",
          "inputs": [],
          "expected": "2",
          "hints": [
            "칸 번호 0은 그대로, 줄 번호만 바뀌어.",
            "1 + 0 + 1이야."
          ],
          "solution": "2"
        },
        "coach": "세로줄은 칸 번호가 같고 줄 번호만 바뀌어요. Unit 17 L8의 왼쪽 세로줄과 같아요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Down to the Right",
        "goal": "왼쪽 위에서 오른쪽 아래로 가는 대각선",
        "explain": "On this diagonal, the row number and the column number are the same.",
        "example": "g = [[1, 0], [0, 1]]\nprint(g[0][0] + g[1][1])",
        "predicts": [
          {
            "code": "g = [[1, 0], [1, 0]]\nprint(g[0][0] + g[1][1])",
            "inputs": [],
            "expected": "1"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3×3 판의 대각선이야. 합은?",
          "code": "g = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]\nprint(g[0][0] + g[1][1] + g[2][2])",
          "inputs": [],
          "expected": "3",
          "hints": [
            "[0][0], [1][1], [2][2]를 더해.",
            "모두 1이야."
          ],
          "solution": "3"
        },
        "coach": "대각선 칸은 두 번호가 같아요: [0][0], [1][1], [2][2]."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Down to the Left",
        "goal": "오른쪽 위에서 왼쪽 아래로 가는 대각선",
        "explain": "On the other diagonal, the row number goes up while the column number goes down.",
        "example": "g = [[0, 1], [1, 0]]\nprint(g[0][1] + g[1][0])",
        "predicts": [
          {
            "code": "g = [[1, 1], [0, 0]]\nprint(g[0][1] + g[1][0])",
            "inputs": [],
            "expected": "1"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3×3 판의 반대 대각선이야. 합은?",
          "code": "g = [[0, 0, 1], [0, 1, 0], [1, 0, 0]]\nprint(g[0][2] + g[1][1] + g[2][0])",
          "inputs": [],
          "expected": "3",
          "hints": [
            "[0][2], [1][1], [2][0]을 더해.",
            "모두 1이야."
          ],
          "solution": "3"
        },
        "coach": "반대 대각선은 줄 번호가 커질 때 칸 번호가 작아져요: [0][2], [1][1], [2][0]."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Bingo with or",
        "goal": "줄 중 하나라도 빙고면 이기기",
        "explain": "Use or to join the checks. One bingo is enough to win.",
        "example": "row_win = False\ndiag_win = True\nprint(row_win or diag_win)",
        "predicts": [
          {
            "code": "row_win = False\ndiag_win = False\nprint(row_win or diag_win)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "합으로 바로 판정해 봐. 무엇이 나올까?",
          "code": "d1 = 3\nd2 = 2\nprint(d1 == 3 or d2 == 3)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "d1 == 3은 True일까?",
            "하나가 True라서 True야."
          ],
          "solution": "True"
        },
        "coach": "Unit 21의 or예요. 두 대각선 중 하나만 빙고여도 이겨요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Count Full Rows",
        "goal": "합이 3인 줄의 개수 세기",
        "intro": "줄마다 합을 구해서 3이면 wins를 1 늘려.",
        "code": "wins = 0\nfor row in [[1, 1, 1], [1, 0, 1], [1, 1, 1]]:\n    if sum(row) == 3:\n        wins += 1\nprint(wins)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "wins": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "wins": "0",
              "row": "[1, 1, 1]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "wins": "0",
              "row": "[1, 1, 1]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "wins": "1",
              "row": "[1, 1, 1]"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "wins": "1",
              "row": "[1, 0, 1]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "wins": "1",
              "row": "[1, 0, 1]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "wins": "1",
              "row": "[1, 1, 1]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "wins": "1",
              "row": "[1, 1, 1]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "wins": "2",
              "row": "[1, 1, 1]"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "wins": "2",
              "row": "[1, 1, 1]"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "줄이 [[1, 1, 1], [0, 1, 1], [1, 0, 0]]이면 wins는?",
          "code": "wins = 0\nfor row in [[1, 1, 1], [0, 1, 1], [1, 0, 0]]:\n    if sum(row) == 3:\n        wins += 1\nprint(wins)",
          "inputs": [],
          "expected": "1",
          "hints": [
            "합은 3, 2, 1이야.",
            "3인 줄은 하나야."
          ],
          "solution": "1"
        },
        "coach": "L3의 줄 판정과 Unit 9의 개수 세기를 합쳤어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "A Column Sum",
        "goal": "세로줄 하나의 합 구하기",
        "intro": "r이 0, 1, 2로 바뀌면서 1번 칸(오른쪽 세로줄)을 더해.",
        "code": "g = [[0, 1], [1, 1], [0, 1]]\ntotal = 0\nfor r in [0, 1, 2]:\n    total += g[r][1]\nprint(total)",
        "inputs": [],
        "expected": "3",
        "trace": [
          {
            "line": 1,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "0",
              "r": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "1",
              "r": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "1",
              "r": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "2",
              "r": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "2",
              "r": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "3",
              "r": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "g": "[[0, 1], [1, 1], [0, 1]]",
              "total": "3",
              "r": "2"
            },
            "output": "3",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "0번 칸(왼쪽 세로줄)을 더하면?",
          "code": "g = [[0, 1], [1, 1], [0, 1]]\ntotal = 0\nfor r in [0, 1, 2]:\n    total += g[r][0]\nprint(total)",
          "inputs": [],
          "expected": "1",
          "hints": [
            "왼쪽 세로줄은 0, 1, 0이야.",
            "합은 1이야."
          ],
          "solution": "1"
        },
        "coach": "L4의 세로줄을 반복으로 바꿨어요. 칸 번호 1은 그대로, 줄 번호 r만 바뀌어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Judge the Game",
        "goal": "== 오타를 고치고, 반대 대각선의 마지막 칸을 채우기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Ask, Do Not Set",
            "guide": "줄이 빙고인지 판정하는데 SyntaxError가 나. 에러가 가리키는 줄을 L3과 비교해 봐.",
            "code": "row = [1, 1, 1]\nif sum(row) = 3:\n    print(\"BINGO\")\nelse:\n    print(\"NO\")",
            "inputs": [],
            "expected": "BINGO",
            "hints": [
              "= 하나는 상자에 넣는 기호야. 같은지 물을 때는 무엇을 쓰지?",
              "sum(row) = 3을 sum(row) == 3으로 고쳐."
            ],
            "solution": "row = [1, 1, 1]\nif sum(row) == 3:\n    print(\"BINGO\")\nelse:\n    print(\"NO\")"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "The Last Square",
            "guide": "두 대각선 중 하나라도 빙고인지 판정해. d2는 오른쪽 위에서 왼쪽 아래로 가는 대각선이야. 빈칸(___)에 마지막 칸을 써 봐. 빈칸을 먼저 채우고 실행해.",
            "code": "g = [[0, 1, 1], [0, 1, 0], [1, 0, 0]]\nd1 = g[0][0] + g[1][1] + g[2][2]\nd2 = g[0][2] + g[1][1] + ___\nif d1 == 3 or d2 == 3:\n    print(\"BINGO\")\nelse:\n    print(\"NO\")",
            "inputs": [],
            "expected": "BINGO",
            "hints": [
              "왼쪽 아래 모서리 칸이야. 몇 번 줄, 몇 번 칸일까?",
              "g[___][___] 모양이야."
            ],
            "solution": "g = [[0, 1, 1], [0, 1, 0], [1, 0, 0]]\nd1 = g[0][0] + g[1][1] + g[2][2]\nd2 = g[0][2] + g[1][1] + g[2][0]\nif d1 == 3 or d2 == 3:\n    print(\"BINGO\")\nelse:\n    print(\"NO\")"
          }
        ],
        "celebrate": "빙고 판정 성공! 반대 대각선 [0][2], [1][1], [2][0]이 모두 1이었어.",
        "coach": "a는 실제로 SyntaxError가 나요. b는 L6의 반대 대각선 규칙을 쓰는 문제예요."
      }
    ]
  },
  {
    "id": "unit29",
    "number": 29,
    "title": "KL Weather Log",
    "titleKo": "쿠알라룸푸르 날씨 일기",
    "subject": "Weather & Data",
    "concepts": [
      "highest and lowest",
      "the average temperature",
      "counting rainy days",
      "the best sunny streak",
      "hot and sunny with and"
    ],
    "theme": {
      "main": "#0e2d40",
      "accent": "#ffd166",
      "soft": "#17435c"
    },
    "words": {
      "diary": [
        "a book where you write about each day",
        "일기"
      ],
      "fly": [
        "to move through the air",
        "날다, 조종하다"
      ],
      "kuala": [
        "part of the city name Kuala Lumpur",
        "쿠알라(쿠알라룸푸르)"
      ],
      "lumpur": [
        "part of the city name Kuala Lumpur",
        "룸푸르(쿠알라룸푸르)"
      ],
      "plane": [
        "a machine that flies in the sky",
        "비행기"
      ],
      "rain": [
        "water falling from clouds",
        "비"
      ],
      "rainy": [
        "with rain falling",
        "비 오는"
      ],
      "sunny": [
        "with lots of sunshine",
        "맑은, 화창한"
      ],
      "umbrella": [
        "a thing that keeps rain off you",
        "우산"
      ],
      "wrong": [
        "not right",
        "틀린"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Best, Rules, Biggest",
        "goal": "최고 기록, and 규칙, max 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit24",
            "code": "best = 1\nbest = max(best, 3)\nprint(best)",
            "inputs": [],
            "expected": "3"
          },
          {
            "kind": "predict",
            "from": "unit21",
            "code": "t = 33\nprint(t >= 30 and t <= 35)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "order",
            "from": "unit10",
            "prompt": "가장 높은 기온을 보여 주게 놓아 봐. 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "temps = [31, 34, 29]",
                "indent": 0
              },
              {
                "text": "print(max(temps))",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "34"
          }
        ],
        "coach": "오늘은 캠프에서 쓸 날씨 일기를 분석해요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: A Weather Diary",
        "goal": "날씨 기록으로 평균, 비 온 날, 연속 맑은 날을 구하는 방법 알기",
        "paragraphs": [
          "Kuala Lumpur is hot almost every day. A boy at a camp writes a weather diary. Each day, he writes the temperature and whether it was sunny or rainy. After a week, his diary is full of numbers and words.",
          "What can a diary tell us? Python can find the highest and lowest temperatures with max and min. It can also find the average. Add all the temperatures, then divide by the number of days.",
          "Python can also count the rainy days. It looks at each day and adds 1 when the day says rain. It can even find the longest run of sunny days in a row, just like a coin streak."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to study a weather diary",
            "How to fly a plane",
            "How to make an umbrella"
          ],
          "answer": 0
        },
        "numberNotes": [
          null,
          null,
          {
            "number": "1",
            "note": "비 온 날을 찾을 때마다 더하는 수"
          }
        ],
        "keySentences": [
          "Each day, he writes the temperature and whether it was sunny or rainy.",
          "Add all the temperatures, then divide by the number of days.",
          "It can even find the longest run of sunny days in a row, just like a coin streak."
        ],
        "keyReasons": [
          "기온(숫자)과 날씨(글자) 두 가지를 기록해.",
          "평균을 구하는 방법이야. 더한 다음 날짜 수로 나눠.",
          "Unit 24의 연속 기록과 같은 방법이야."
        ],
        "coach": "캠프에서 예훈이가 직접 날씨를 적어 와서 숫자만 바꿔 넣어 봐도 좋아요. 평균은 // 로 구해서 정수만 나와요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Read the Diary",
        "goal": "기온과 날씨 기록에서 차이·평균·개수 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "The temperatures are 30, 34, 28 and 32. What is the difference between the highest and the lowest?",
            "answers": [
              "6"
            ],
            "hint": "가장 높은 기온에서 가장 낮은 기온을 빼 봐.",
            "wrongHints": {
              "34": "최고 기온이 아니라 최고에서 최저를 뺀 차이야.",
              "28": "가장 낮은 기온이 아니라 둘의 차이를 구해 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "What is the average of 30, 34, 28 and 32?",
            "answers": [
              "31"
            ],
            "hint": "모두 더한 뒤 4로 나눠 봐.",
            "wrongHints": {
              "124": "다 더한 뒤 날짜 수(4)로 나눠야 평균이야."
            }
          },
          {
            "id": "q3",
            "prompt": "The weather was sun, rain, sun, rain, rain. How many rainy days were there?",
            "answers": [
              "3"
            ],
            "hint": "rain만 세어 봐.",
            "wrongHints": {
              "2": "맑은 날이 아니라 rain의 개수를 세야 해.",
              "5": "전체 날짜가 아니라 비 온 날만 세어 봐."
            }
          },
          {
            "id": "q4",
            "prompt": "The weather was sun, sun, rain, sun, sun, sun. What is the longest sunny streak?",
            "answers": [
              "3"
            ],
            "hint": "rain이 나오면 연속 기록이 끊겨.",
            "wrongHints": {
              "5": "비가 오면 연속 기록이 0으로 끊겨. 이어진 칸만 세야 해."
            }
          },
          {
            "id": "q5",
            "prompt": "What is the sum of 30, 32, 34, 31 and 33?",
            "answers": [
              "160"
            ],
            "hint": "30 다섯 개에 끝자리를 더해 봐.",
            "wrongHints": {
              "32": "평균이 아니라 5일 기온을 모두 더한 합이야."
            }
          }
        ],
        "coach": "2번의 124는 더하기만 하고 나누지 않은 답이에요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Highest and Lowest",
        "goal": "max와 min으로 가장 높고 낮은 기온 찾기",
        "explain": "max gives the biggest number in a list, and min gives the smallest.",
        "example": "temps = [31, 34, 29, 32]\nprint(max(temps))\nprint(min(temps))",
        "predicts": [
          {
            "code": "temps = [28, 33, 30]\nprint(max(temps) - min(temps))",
            "inputs": [],
            "expected": "5"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "가장 높은 기온은 몇 번 칸에 있을까?",
          "code": "temps = [31, 34, 29]\nprint(temps.index(max(temps)))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "가장 높은 기온은 34야.",
            "34는 1번 칸에 있어."
          ],
          "solution": "1"
        },
        "coach": "Unit 10의 max와 min, Unit 6의 .index를 다시 써요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "The Average",
        "goal": "평균 기온 구하기",
        "explain": "Add all the temperatures, then divide by the number of days. // gives a whole number.",
        "example": "temps = [30, 32, 34]\navg = sum(temps) // len(temps)\nprint(avg)",
        "predicts": [
          {
            "code": "temps = [30, 34, 28, 32]\nprint(sum(temps) // len(temps))",
            "inputs": [],
            "expected": "31"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "합만 보여 주면?",
          "code": "temps = [30, 32, 34]\nprint(sum(temps))",
          "inputs": [],
          "expected": "96",
          "hints": [
            "나누기가 없어.",
            "30 + 32 + 34야."
          ],
          "solution": "96"
        },
        "coach": "Unit 10에서 평균을 구한 방법과 같아요. len은 날짜 수예요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Rainy Days",
        "goal": "비 온 날만 찾기",
        "explain": "Check each day. If the day says rain, do something.",
        "example": "for w in [\"sun\", \"rain\", \"rain\"]:\n    if w == \"rain\":\n        print(\"rain\")",
        "predicts": [
          {
            "code": "for w in [\"rain\", \"sun\", \"sun\"]:\n    if w == \"sun\":\n        print(w)",
            "inputs": [],
            "expected": "sun\nsun"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "몇 번째 날에 비가 왔을까?",
          "code": "days = [\"sun\", \"rain\", \"sun\"]\nprint(days.index(\"rain\"))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "0번부터 세.",
            "rain은 1번 칸이야."
          ],
          "solution": "1"
        },
        "coach": "글자도 == 로 같은지 확인할 수 있어요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Best Streak",
        "goal": "연속 기록과 최고 기록 중 큰 값 남기기",
        "explain": "best = max(best, streak) keeps the longest sunny streak so far.",
        "example": "best = 2\nstreak = 3\nbest = max(best, streak)\nprint(best)",
        "predicts": [
          {
            "code": "best = 4\nstreak = 1\nbest = max(best, streak)\nprint(best)",
            "inputs": [],
            "expected": "4"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "비가 와서 streak이 0이 됐어. best는?",
          "code": "best = 3\nstreak = 0\nbest = max(best, streak)\nprint(best)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "최고 기록은 줄어들지 않아.",
            "3과 0 중 큰 값이야."
          ],
          "solution": "3"
        },
        "coach": "Unit 24의 max(best, streak)와 같아요. 연속 기록이 끊겨도 최고 기록은 남아요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Hot and Sunny",
        "goal": "and로 덥고 맑은 날 찾기",
        "explain": "Use and when both rules must be true: hot and sunny.",
        "example": "temp = 33\nw = \"sun\"\nif temp >= 32 and w == \"sun\":\n    print(\"hot\")",
        "predicts": [
          {
            "code": "temp = 33\nw = \"rain\"\nif temp >= 32 and w == \"sun\":\n    print(\"hot\")\nprint(\"ok\")",
            "inputs": [],
            "expected": "ok"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "비가 오거나 아주 더우면 집에 있어. 무엇이 나올까?",
          "code": "temp = 35\nw = \"sun\"\nif temp >= 35 or w == \"rain\":\n    print(\"stay in\")",
          "inputs": [],
          "expected": "stay in",
          "hints": [
            "두 규칙을 하나씩 확인해 봐.",
            "35 >= 35가 True야."
          ],
          "solution": "stay in"
        },
        "coach": "Unit 21의 and, or를 날씨에 써요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Count the Rain",
        "goal": "비 온 날 세기",
        "intro": "날마다 w를 확인해서 rain이면 rain 상자에 1을 더해.",
        "code": "rain = 0\nfor w in [\"rain\", \"sun\", \"rain\"]:\n    if w == \"rain\":\n        rain += 1\nprint(rain)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "rain": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "rain": "0",
              "w": "rain"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "rain": "0",
              "w": "rain"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "rain": "1",
              "w": "rain"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "rain": "1",
              "w": "sun"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "rain": "1",
              "w": "sun"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "rain": "1",
              "w": "rain"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "rain": "1",
              "w": "rain"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "rain": "2",
              "w": "rain"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "rain": "2",
              "w": "rain"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "날씨가 sun, rain, rain, sun이면?",
          "code": "rain = 0\nfor w in [\"sun\", \"rain\", \"rain\", \"sun\"]:\n    if w == \"rain\":\n        rain += 1\nprint(rain)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "rain이 몇 번이지?",
            "두 번이야."
          ],
          "solution": "2"
        },
        "coach": "L5와 Unit 9의 개수 세기를 합쳤어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Sunny Streak",
        "goal": "연속 맑은 날과 최고 기록 따라가기",
        "intro": "맑으면 streak에 1을 더하고, 비가 오면 0으로 돌아가. 매일 best를 max로 확인해.",
        "code": "streak = 0\nbest = 0\nfor w in [\"sun\", \"rain\"]:\n    if w == \"sun\":\n        streak += 1\n    else:\n        streak = 0\n    best = max(best, streak)\nprint(best)",
        "inputs": [],
        "expected": "1",
        "trace": [
          {
            "line": 1,
            "vars": {
              "streak": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "streak": "0",
              "best": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "streak": "0",
              "best": "0",
              "w": "sun"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "streak": "0",
              "best": "0",
              "w": "sun"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "streak": "1",
              "best": "0",
              "w": "sun"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "streak": "1",
              "best": "1",
              "w": "sun"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "streak": "1",
              "best": "1",
              "w": "rain"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "streak": "1",
              "best": "1",
              "w": "rain"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "streak": "0",
              "best": "1",
              "w": "rain"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "streak": "0",
              "best": "1",
              "w": "rain"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 9,
            "vars": {
              "streak": "0",
              "best": "1",
              "w": "rain"
            },
            "output": "1",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "날씨가 sun, sun, rain이면 best는?",
          "code": "streak = 0\nbest = 0\nfor w in [\"sun\", \"sun\", \"rain\"]:\n    if w == \"sun\":\n        streak += 1\n    else:\n        streak = 0\n    best = max(best, streak)\nprint(best)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "두 번 연속 맑았어.",
            "비가 와도 best는 2로 남아."
          ],
          "solution": "2"
        },
        "coach": "Unit 24 L8의 연속 기록에 L6의 max를 붙였어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Fix the Diary",
        "goal": "잘못 센 날씨를 고치고, 최고 기록을 남기는 빈칸 채우기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Counting the Wrong Days",
            "guide": "평균 기온과 비 온 날을 보여 주는데 31 3이 나와. 비 온 날은 2일이어야 해. 에러는 없어. 무엇을 세고 있을까?",
            "code": "temps = [30, 34, 28, 32]\navg = sum(temps) // len(temps)\nrain = 0\nfor w in [\"sun\", \"rain\", \"sun\", \"rain\", \"sun\"]:\n    if w == \"sun\":\n        rain += 1\nprint(avg, rain)",
            "inputs": [],
            "expected": "31 2",
            "hints": [
              "지금은 어떤 날씨를 세고 있지?",
              "\"sun\"을 \"rain\"으로 바꿔."
            ],
            "solution": "temps = [30, 34, 28, 32]\navg = sum(temps) // len(temps)\nrain = 0\nfor w in [\"sun\", \"rain\", \"sun\", \"rain\", \"sun\"]:\n    if w == \"rain\":\n        rain += 1\nprint(avg, rain)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Keep the Best",
            "guide": "여섯 날 중 가장 긴 연속 맑은 날을 찾아. 빈칸(___)에 지금 연속 기록과 최고 기록 중 큰 값을 넣어 봐. 빈칸을 먼저 채우고 실행해.",
            "code": "streak = 0\nbest = 0\nfor w in [\"sun\", \"sun\", \"rain\", \"sun\", \"sun\", \"sun\"]:\n    if w == \"sun\":\n        streak += 1\n    else:\n        streak = 0\n    best = ___\nprint(best)",
            "inputs": [],
            "expected": "3",
            "hints": [
              "L6에서 큰 값을 남길 때 무엇을 썼지?",
              "best = max(___, ___) 모양이야."
            ],
            "solution": "streak = 0\nbest = 0\nfor w in [\"sun\", \"sun\", \"rain\", \"sun\", \"sun\", \"sun\"]:\n    if w == \"sun\":\n        streak += 1\n    else:\n        streak = 0\n    best = max(best, streak)\nprint(best)"
          }
        ],
        "celebrate": "날씨 일기 분석 완료! 비가 온 뒤 3일 연속 맑았어. 캠프에서 진짜 날씨를 적어 와서 리스트를 바꿔 봐!",
        "coach": "a는 에러 없이 다른 날씨를 세는 버그예요. b는 Unit 24 미션과 같은 max 패턴이에요."
      }
    ]
  },
  {
    "id": "unit30",
    "number": 30,
    "title": "Night Market Budget",
    "titleKo": "야시장 예산",
    "subject": "Money & Math",
    "concepts": [
      "a price list",
      "adding up a basket",
      "staying in the budget",
      "money left over",
      "the cheapest food"
    ],
    "theme": {
      "main": "#40122e",
      "accent": "#ff9ecf",
      "soft": "#5c1c43"
    },
    "words": {
      "basket": [
        "a holder for things you buy",
        "장바구니"
      ],
      "budget": [
        "the money you can spend",
        "예산"
      ],
      "cheapest": [
        "costing the least money",
        "가장 싼"
      ],
      "cost": [
        "to need this much money to buy",
        "값이 ~이다"
      ],
      "everything": [
        "all things",
        "모든 것"
      ],
      "fresh": [
        "just made, new",
        "신선한"
      ],
      "juice": [
        "a drink made from fruit",
        "주스"
      ],
      "kuala": [
        "part of the city name Kuala Lumpur",
        "쿠알라(쿠알라룸푸르)"
      ],
      "lumpur": [
        "part of the city name Kuala Lumpur",
        "룸푸르(쿠알라룸푸르)"
      ],
      "mango": [
        "a sweet yellow fruit",
        "망고"
      ],
      "market": [
        "a place where people buy and sell",
        "시장"
      ],
      "minus": [
        "take away, subtract",
        "빼기"
      ],
      "money": [
        "what you use to buy things",
        "돈"
      ],
      "pay": [
        "to give money for something",
        "돈을 내다"
      ],
      "price": [
        "how much something costs",
        "가격"
      ],
      "prices": [
        "how much things cost",
        "가격들"
      ],
      "ringgit": [
        "the money used in Malaysia",
        "링깃(말레이시아 돈)"
      ],
      "roti": [
        "a flat bread from Malaysia",
        "로티(말레이시아 빵)"
      ],
      "rotis": [
        "flat breads from Malaysia",
        "로티들"
      ],
      "satay": [
        "meat on a stick, cooked over fire",
        "사테(꼬치구이)"
      ],
      "satays": [
        "sticks of grilled meat",
        "사테들"
      ],
      "shopping": [
        "buying things",
        "쇼핑, 장보기"
      ],
      "spend": [
        "to use money",
        "쓰다(돈을)"
      ],
      "stall": [
        "a small shop at a market",
        "노점, 가판대"
      ],
      "stalls": [
        "small shops at a market",
        "노점들"
      ],
      "street": [
        "a road in a town",
        "거리"
      ],
      "typo": [
        "a mistake in typing",
        "오타"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Labels and Sums",
        "goal": "딕셔너리 값 꺼내기, 합계, 누적 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit16",
            "code": "speed = {\"cat\": 30, \"dog\": 25}\nprint(speed[\"cat\"])",
            "inputs": [],
            "expected": "30"
          },
          {
            "kind": "predict",
            "from": "unit29",
            "code": "temps = [8, 5, 4]\nprint(min(temps), sum(temps))",
            "inputs": [],
            "expected": "4 17"
          },
          {
            "kind": "order",
            "from": "unit5",
            "prompt": "5를 두 번 더해서 10이 나오게 해 봐. 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "total = 0",
                "indent": 0
              },
              {
                "text": "total += 5",
                "indent": 0
              },
              {
                "text": "total += 5",
                "indent": 0
              },
              {
                "text": "print(total)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "10"
          }
        ],
        "coach": "오늘은 딕셔너리를 가격표로 써요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Shopping at the Night Market",
        "goal": "가격표로 합계와 남은 돈을 계산하는 방법 알기",
        "paragraphs": [
          "At night, a street in Kuala Lumpur turns into a busy market. There are stalls with satay, fresh juice, roti and mango. You have 20 ringgit to spend. What can you buy without running out of money?",
          "A price list works like a dictionary. The name of the food is the label, and the price is the value. To add up your basket, look up the price of each food and add it to the total.",
          "Before you pay, check the total. If the total is less than or equal to your budget, you can buy everything. Then you can find how much money is left. Budget minus total gives the change."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to plan shopping with a budget",
            "How to cook satay",
            "How to build a market stall"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "20",
            "note": "야시장에서 쓸 수 있는 돈(링깃)"
          },
          null,
          null
        ],
        "keySentences": [
          "You have 20 ringgit to spend.",
          "The name of the food is the label, and the price is the value.",
          "Budget minus total gives the change."
        ],
        "keyReasons": [
          "쓸 수 있는 돈, 즉 예산이야.",
          "Unit 16의 딕셔너리와 같아. 이름표는 음식, 값은 가격이야.",
          "남은 돈을 구하는 방법이야."
        ],
        "coach": "가격은 수업용으로 정한 가상 가격이에요(사테 8, 주스 5, 로티 4, 망고 7링깃)."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Plan Your Basket",
        "goal": "가격 합계와 남은 돈 구하기 · 숫자만 입력해 봐 (사테 8, 주스 5, 로티 4, 망고 7)",
        "questions": [
          {
            "id": "q1",
            "prompt": "Satay is 8, juice is 5 and roti is 4. How much do all three cost?",
            "answers": [
              "17"
            ],
            "hint": "세 가격을 더해 봐.",
            "wrongHints": {
              "13": "로티 가격 4도 함께 더해야 해."
            }
          },
          {
            "id": "q2",
            "prompt": "You have 20 ringgit and spend 17. How much is left?",
            "answers": [
              "3"
            ],
            "hint": "20에서 17을 빼 봐.",
            "wrongHints": {
              "17": "쓴 돈이 아니라 예산에서 빼고 남은 돈이야.",
              "37": "더하는 게 아니라 20에서 17을 빼야 해."
            }
          },
          {
            "id": "q3",
            "prompt": "Two satays and one mango cost 23. Your budget is 20. How much more money do you need?",
            "answers": [
              "3"
            ],
            "hint": "23에서 20을 빼 봐.",
            "wrongHints": {
              "23": "총 가격이 아니라 모자란 돈이야. 23에서 20을 빼 봐."
            }
          },
          {
            "id": "q4",
            "prompt": "The prices are 8, 5, 4 and 7. What is the cheapest price?",
            "answers": [
              "4"
            ],
            "hint": "가장 작은 수를 찾아.",
            "wrongHints": {
              "8": "가장 비싼 게 아니라 가장 싼 가격이야."
            }
          },
          {
            "id": "q5",
            "prompt": "Roti is 4 ringgit. How many rotis can you buy with 20 ringgit?",
            "answers": [
              "5"
            ],
            "hint": "20을 4로 나눠 봐.",
            "wrongHints": {
              "16": "남은 돈이 아니라 살 수 있는 개수야. 20을 4로 나눠 봐."
            }
          }
        ],
        "coach": "2번과 3번은 '남은 돈'과 '모자란 돈'을 구별하는 문제예요. 둘 다 빼기예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Read the Price List",
        "goal": "가격표 딕셔너리에서 가격 꺼내기",
        "explain": "Put the name of the food in brackets to get its price.",
        "example": "menu = {\"satay\": 8, \"juice\": 5}\nprint(menu[\"satay\"])",
        "predicts": [
          {
            "code": "menu = {\"satay\": 8, \"juice\": 5}\nprint(menu[\"juice\"])",
            "inputs": [],
            "expected": "5"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "새 음식을 추가하고 꺼내 봐.",
          "code": "menu = {\"satay\": 8}\nmenu[\"mango\"] = 7\nprint(menu[\"mango\"])",
          "inputs": [],
          "expected": "7",
          "hints": [
            "Unit 16에서 이름표를 추가한 방법이야.",
            "mango의 값은 7이야."
          ],
          "solution": "7"
        },
        "coach": "Unit 16의 딕셔너리를 가격표로 써요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Two Foods",
        "goal": "두 음식의 가격 더하기",
        "explain": "Look up each price, then add them.",
        "example": "menu = {\"satay\": 8, \"juice\": 5}\ntotal = menu[\"satay\"] + menu[\"juice\"]\nprint(total)",
        "predicts": [
          {
            "code": "menu = {\"roti\": 4, \"mango\": 7}\nprint(menu[\"roti\"] + menu[\"mango\"])",
            "inputs": [],
            "expected": "11"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "사테를 두 개 사면?",
          "code": "menu = {\"satay\": 8}\nprint(menu[\"satay\"] * 2)",
          "inputs": [],
          "expected": "16",
          "hints": [
            "한 개에 8이야.",
            "8 × 2야."
          ],
          "solution": "16"
        },
        "coach": "가격을 꺼낸 다음에는 보통 숫자처럼 더하고 곱할 수 있어요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "In the Budget?",
        "goal": "합계가 예산 안에 드는지 확인하기",
        "explain": "<= means less than or equal to. If the total is not more than the budget, you can buy it.",
        "example": "budget = 20\ntotal = 16\nif total <= budget:\n    print(\"ok\")",
        "predicts": [
          {
            "code": "budget = 20\ntotal = 23\nif total <= budget:\n    print(\"ok\")\nprint(\"check\")",
            "inputs": [],
            "expected": "check"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "딱 20이면?",
          "code": "budget = 20\ntotal = 20\nprint(total <= budget)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "20 <= 20은 True일까?",
            "같아도 괜찮아서 True야."
          ],
          "solution": "True"
        },
        "coach": "<= 는 '작거나 같다'예요. 예산과 딱 같아도 살 수 있어요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Money Left",
        "goal": "예산에서 합계를 빼서 남은 돈 구하기",
        "explain": "Budget minus total is the money you have left.",
        "example": "budget = 20\ntotal = 14\nleft = budget - total\nprint(left)",
        "predicts": [
          {
            "code": "budget = 20\ntotal = 17\nprint(budget - total)",
            "inputs": [],
            "expected": "3"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "로티 하나를 더 사면 남은 돈은?",
          "code": "left = 6\nleft -= 4\nprint(left)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "로티는 4링깃이야.",
            "6 - 4야."
          ],
          "solution": "2"
        },
        "coach": "남은 돈은 늘 0 이상이 되도록 숫자를 맞췄어요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "The Cheapest",
        "goal": "min으로 가장 싼 가격 찾기",
        "explain": "min gives the smallest number in a list.",
        "example": "prices = [8, 5, 4]\nprint(min(prices))",
        "predicts": [
          {
            "code": "prices = [12, 6, 9]\nprint(min(prices))",
            "inputs": [],
            "expected": "6"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "가장 싼 것은 몇 번 칸에 있을까?",
          "code": "prices = [8, 5, 4, 7]\nprint(prices.index(min(prices)))",
          "inputs": [],
          "expected": "2",
          "hints": [
            "가장 싼 가격은 4야.",
            "4는 2번 칸에 있어."
          ],
          "solution": "2"
        },
        "coach": "Unit 10의 min이에요. 도전은 Unit 29 L3처럼 .index와 함께 써요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Fill the Basket",
        "goal": "장바구니의 음식 가격 더하기",
        "intro": "item이 바뀔 때마다 그 가격을 total에 더해.",
        "code": "menu = {\"satay\": 8, \"juice\": 5}\ntotal = 0\nfor item in [\"satay\", \"juice\", \"satay\"]:\n    total += menu[item]\nprint(total)",
        "inputs": [],
        "expected": "21",
        "trace": [
          {
            "line": 1,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "0",
              "item": "satay"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "8",
              "item": "satay"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "8",
              "item": "juice"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "13",
              "item": "juice"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "13",
              "item": "satay"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "21",
              "item": "satay"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "menu": "{'satay': 8, 'juice': 5}",
              "total": "21",
              "item": "satay"
            },
            "output": "21",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "주스, 주스, 사테를 사면?",
          "code": "menu = {\"satay\": 8, \"juice\": 5}\ntotal = 0\nfor item in [\"juice\", \"juice\", \"satay\"]:\n    total += menu[item]\nprint(total)",
          "inputs": [],
          "expected": "18",
          "hints": [
            "5 + 5 + 8이야.",
            "18이야."
          ],
          "solution": "18"
        },
        "coach": "Unit 5의 누적에 딕셔너리 가격표를 썼어요. item이 이름표 역할을 해요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Can I Buy It?",
        "goal": "예산 안이면 남은 돈 구하기",
        "intro": "합계가 예산보다 작거나 같으면 남은 돈을 구하고, 넘으면 0으로 해.",
        "code": "menu = {\"satay\": 8, \"roti\": 4}\nbudget = 15\ntotal = menu[\"satay\"] + menu[\"roti\"]\nif total <= budget:\n    left = budget - total\nelse:\n    left = 0\nprint(left)",
        "inputs": [],
        "expected": "3",
        "trace": [
          {
            "line": 1,
            "vars": {
              "menu": "{'satay': 8, 'roti': 4}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "menu": "{'satay': 8, 'roti': 4}",
              "budget": "15"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "menu": "{'satay': 8, 'roti': 4}",
              "budget": "15",
              "total": "12"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "menu": "{'satay': 8, 'roti': 4}",
              "budget": "15",
              "total": "12"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "menu": "{'satay': 8, 'roti': 4}",
              "budget": "15",
              "total": "12",
              "left": "3"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "menu": "{'satay': 8, 'roti': 4}",
              "budget": "15",
              "total": "12",
              "left": "3"
            },
            "output": "3",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "예산이 10이면 left는?",
          "code": "menu = {\"satay\": 8, \"roti\": 4}\nbudget = 10\ntotal = menu[\"satay\"] + menu[\"roti\"]\nif total <= budget:\n    left = budget - total\nelse:\n    left = 0\nprint(left)",
          "inputs": [],
          "expected": "0",
          "hints": [
            "합계 12는 10보다 커.",
            "else로 가서 0이 돼."
          ],
          "solution": "0"
        },
        "coach": "L5의 <= 와 L6의 빼기를 if/else로 합쳤어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Market Night",
        "goal": "이름표 오타를 고치고, 남은 돈을 출력하는 빈칸 채우기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "A Typo in the Basket",
            "guide": "세 가지를 사서 합계를 구하는데 KeyError가 나. 에러 메시지에 나온 이름표를 가격표와 비교해 봐.",
            "code": "menu = {\"satay\": 8, \"juice\": 5, \"roti\": 4}\ntotal = 0\nfor item in [\"satay\", \"juic\", \"roti\"]:\n    total += menu[item]\nprint(total)",
            "inputs": [],
            "expected": "17",
            "hints": [
              "가격표에 있는 이름표와 글자 하나까지 같아야 해.",
              "\"juic\"에 빠진 글자를 넣어."
            ],
            "solution": "menu = {\"satay\": 8, \"juice\": 5, \"roti\": 4}\ntotal = 0\nfor item in [\"satay\", \"juice\", \"roti\"]:\n    total += menu[item]\nprint(total)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "What Is Left?",
            "guide": "사테, 로티, 주스를 사. 예산 안에 들면 남은 돈을 보여 줘. 빈칸(___)에 남은 돈을 구하는 식을 써 봐. 빈칸을 먼저 채우고 실행해.",
            "code": "menu = {\"satay\": 8, \"juice\": 5, \"roti\": 4}\nbudget = 20\ntotal = 0\nfor item in [\"satay\", \"roti\", \"juice\"]:\n    total += menu[item]\nif total <= budget:\n    print(___)\nelse:\n    print(\"over\")",
            "inputs": [],
            "expected": "3",
            "hints": [
              "남은 돈은 무엇에서 무엇을 빼야 할까?",
              "print(___ - ___) 모양이야."
            ],
            "solution": "menu = {\"satay\": 8, \"juice\": 5, \"roti\": 4}\nbudget = 20\ntotal = 0\nfor item in [\"satay\", \"roti\", \"juice\"]:\n    total += menu[item]\nif total <= budget:\n    print(budget - total)\nelse:\n    print(\"over\")"
          }
        ],
        "celebrate": "야시장 성공! 17링깃을 쓰고 3링깃이 남았어.",
        "coach": "a는 실제로 KeyError가 나요. Unit 16 미션과 같은 이름표 오타예요."
      }
    ]
  },
  {
    "id": "unit31",
    "number": 31,
    "title": "Piano Keys Pattern",
    "titleKo": "피아노 건반 규칙",
    "subject": "Music & Math",
    "concepts": [
      "remainder by 7",
      "back to 0 every 7",
      "a list of notes",
      "finding a note with %",
      "the same note"
    ],
    "theme": {
      "main": "#1c1c3a",
      "accent": "#e0e0ff",
      "soft": "#2b2b55"
    },
    "words": {
      "fa": [
        "the fourth note: do re mi fa",
        "파(음 이름)"
      ],
      "guitar": [
        "a music instrument with strings",
        "기타"
      ],
      "key": [
        "a part of a piano you press",
        "건반"
      ],
      "keys": [
        "parts of a piano you press",
        "건반들"
      ],
      "la": [
        "the sixth note",
        "라(음 이름)"
      ],
      "mi": [
        "the third note",
        "미(음 이름)"
      ],
      "piano": [
        "a music instrument with black and white keys",
        "피아노"
      ],
      "re": [
        "the second note",
        "레(음 이름)"
      ],
      "si": [
        "the seventh note",
        "시(음 이름)"
      ],
      "sol": [
        "the fifth note",
        "솔(음 이름)"
      ],
      "tune": [
        "to make an instrument sound right",
        "조율하다"
      ],
      "white": [
        "the color of snow",
        "흰색의"
      ],
      "wrong": [
        "not right",
        "틀린"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Remainders and Lists",
        "goal": "나머지, 리스트 번호, for 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit20",
            "code": "print(9 % 2)",
            "inputs": [],
            "expected": "1"
          },
          {
            "kind": "predict",
            "from": "unit7",
            "code": "notes = [\"do\", \"re\", \"mi\"]\nprint(notes[2])",
            "inputs": [],
            "expected": "mi"
          },
          {
            "kind": "order",
            "from": "unit4",
            "prompt": "0부터 2까지 보여 주게 놓아 봐. 보여 주는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "for n in range(3):",
                "indent": 0
              },
              {
                "text": "print(n)",
                "indent": 1
              }
            ],
            "inputs": [],
            "expected": "0\n1\n2"
          }
        ],
        "coach": "첫 문제의 % 가 오늘의 주인공이에요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Seven Notes Again and Again",
        "goal": "건반 번호를 7로 나눈 나머지로 음 이름을 찾는 방법 알기",
        "paragraphs": [
          "Look at the white keys on a piano. The notes go do, re, mi, fa, sol, la, si. Then the next key is do again! The same 7 notes repeat again and again, from the left end of the piano to the right end.",
          "Let's number the white keys from 0. Key 0 is do, key 1 is re, and key 6 is si. Key 7 is do again, because the pattern starts over. Key 8 is re, and key 9 is mi.",
          "How can Python find the note of any key? Divide the key number by 7 and keep the remainder. The remainder is always from 0 to 6, so it picks one of the 7 notes in the list."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How piano notes repeat",
            "How to tune a guitar",
            "How to build a piano"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "7",
            "note": "반복되는 음의 개수"
          },
          {
            "number": "9",
            "note": "미(mi)가 되는 건반 번호"
          },
          null
        ],
        "keySentences": [
          "The same 7 notes repeat again and again, from the left end of the piano to the right end.",
          "Key 7 is do again, because the pattern starts over.",
          "Divide the key number by 7 and keep the remainder."
        ],
        "keyReasons": [
          "7개 음이 계속 반복돼. 그래서 % 7을 써.",
          "7번 건반에서 처음으로 돌아가.",
          "나머지가 음 리스트의 번호가 돼."
        ],
        "coach": "피아노 흰 건반 7개만 다뤄요. Unit 6의 암호 원판처럼 끝에서 처음으로 돌아가는 규칙이에요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Remainders by 7",
        "goal": "7로 나눈 나머지와 건반 번호 구하기 · 숫자만 입력해 봐 (0=도, 1=레, 2=미 …)",
        "questions": [
          {
            "id": "q1",
            "prompt": "What is 10 % 7?",
            "answers": [
              "3"
            ],
            "hint": "10에서 7을 한 번 빼 봐.",
            "wrongHints": {
              "1": "몫이 아니라 7로 나누고 남은 나머지야."
            }
          },
          {
            "id": "q2",
            "prompt": "What is 14 % 7?",
            "answers": [
              "0"
            ],
            "hint": "14는 7로 나누어떨어져.",
            "wrongHints": {
              "2": "14 ÷ 7의 몫은 2지만 나머지는 딱 떨어져서 0이야."
            }
          },
          {
            "id": "q3",
            "prompt": "What is 23 % 7?",
            "answers": [
              "2"
            ],
            "hint": "7 × 3 = 21이야.",
            "wrongHints": {
              "3": "3은 몫이야. 23에서 21을 뺀 나머지를 구해 봐."
            }
          },
          {
            "id": "q4",
            "prompt": "From key 0 to key 14, how many keys are do?",
            "answers": [
              "3"
            ],
            "hint": "나머지가 0인 건반을 찾아 봐.",
            "wrongHints": {
              "2": "0번 건반도 도야. 0, 7, 14를 다 세어 봐.",
              "15": "전체 건반 수가 아니라 도만 세야 해."
            }
          },
          {
            "id": "q5",
            "prompt": "Key 2 is mi. Two groups of 7 keys higher, which key is mi again?",
            "answers": [
              "16"
            ],
            "hint": "7을 두 번 더해 봐.",
            "wrongHints": {
              "9": "7을 한 번만 더했어. 한 번 더 더해 봐."
            }
          }
        ],
        "coach": "1번과 3번은 몫과 나머지를 구별하는 문제예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Remainder by 7",
        "goal": "7로 나눈 나머지 구하기",
        "explain": "n % 7 is what is left after taking away as many 7s as you can.",
        "example": "print(10 % 7)",
        "predicts": [
          {
            "code": "print(15 % 7)",
            "inputs": [],
            "expected": "1"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "몫과 나머지를 함께 보여 줘.",
          "code": "print(10 // 7, 10 % 7)",
          "inputs": [],
          "expected": "1 3",
          "hints": [
            "// 는 몫, % 는 나머지야.",
            "10은 7이 한 번 들어가고 3이 남아."
          ],
          "solution": "1 3"
        },
        "coach": "Unit 1의 //, % 를 다시 써요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Back to 0",
        "goal": "7마다 나머지가 0으로 돌아오기",
        "explain": "The remainder grows to 6, then goes back to 0 at 7.",
        "example": "for n in [6, 7, 8]:\n    print(n % 7)",
        "predicts": [
          {
            "code": "for n in [13, 14, 15]:\n    print(n % 7)",
            "inputs": [],
            "expected": "6\n0\n1"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "0부터 7까지 나머지를 모두 보여 줘. 마지막 수는?",
          "code": "for n in range(8):\n    last = n % 7\nprint(last)",
          "inputs": [],
          "expected": "0",
          "hints": [
            "n이 7일 때 나머지는?",
            "7 % 7은 0이야."
          ],
          "solution": "0"
        },
        "coach": "나머지는 0에서 6 사이만 나와요. 그래서 음 7개 중 하나를 고를 수 있어요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "A List of Notes",
        "goal": "음 이름 리스트에서 꺼내기",
        "explain": "Put the seven notes in a list. Number 0 is do and number 6 is si.",
        "example": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nprint(notes[2])",
        "predicts": [
          {
            "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nprint(notes[6])",
            "inputs": [],
            "expected": "si"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "음이 몇 개일까?",
          "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nprint(len(notes))",
          "inputs": [],
          "expected": "7",
          "hints": [
            "리스트에 이름이 몇 개 있지?",
            "도부터 시까지 7개야."
          ],
          "solution": "7"
        },
        "coach": "Unit 7의 리스트 번호예요. 번호가 0부터 시작해요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Find the Note",
        "goal": "나머지로 음 이름 찾기",
        "explain": "First find n % 7, then use it as the number in the notes list.",
        "example": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nidx = 9 % 7\nprint(notes[idx])",
        "predicts": [
          {
            "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nidx = 13 % 7\nprint(notes[idx])",
            "inputs": [],
            "expected": "si"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "21번 건반은 무슨 음일까?",
          "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nprint(notes[21 % 7])",
          "inputs": [],
          "expected": "do",
          "hints": [
            "21 % 7부터 구해 봐.",
            "나머지 0은 do야."
          ],
          "solution": "do"
        },
        "coach": "두 단계예요: 나머지 구하기 → 그 번호의 음 꺼내기."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "The Same Note",
        "goal": "두 건반이 같은 음인지 확인하기 · True나 False로 답해",
        "explain": "Two keys play the same note when their remainders by 7 are the same.",
        "example": "print(1 % 7 == 8 % 7)",
        "predicts": [
          {
            "code": "print(2 % 7 == 10 % 7)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3번과 17번 건반은 같은 음일까?",
          "code": "print(3 % 7 == 17 % 7)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "17 % 7은 3이야.",
            "둘 다 3이라서 True야."
          ],
          "solution": "True"
        },
        "coach": "나머지가 같으면 같은 음이에요. 옥타브만 달라요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Play Two Keys",
        "goal": "건반 번호를 음 이름으로 바꾸기",
        "intro": "n마다 나머지 idx를 구하고, 그 번호의 음을 보여 줘.",
        "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nfor n in [7, 9]:\n    idx = n % 7\n    print(notes[idx])",
        "inputs": [],
        "expected": "do\nmi",
        "trace": [
          {
            "line": 1,
            "vars": {
              "notes": "['do', 're', 'mi', 'fa', 'sol', 'la', 'si']"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "notes": "['do', 're', 'mi', 'fa', 'sol', 'la', 'si']",
              "n": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "notes": "['do', 're', 'mi', 'fa', 'sol', 'la', 'si']",
              "n": "7",
              "idx": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "notes": "['do', 're', 'mi', 'fa', 'sol', 'la', 'si']",
              "n": "7",
              "idx": "0"
            },
            "output": "do",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "notes": "['do', 're', 'mi', 'fa', 'sol', 'la', 'si']",
              "n": "9",
              "idx": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "notes": "['do', 're', 'mi', 'fa', 'sol', 'la', 'si']",
              "n": "9",
              "idx": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "notes": "['do', 're', 'mi', 'fa', 'sol', 'la', 'si']",
              "n": "9",
              "idx": "2"
            },
            "output": "mi",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "건반 11과 14는?",
          "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nfor n in [11, 14]:\n    idx = n % 7\n    print(notes[idx])",
          "inputs": [],
          "expected": "sol\ndo",
          "hints": [
            "11 % 7은 4, 14 % 7은 0이야.",
            "4번은 sol, 0번은 do야."
          ],
          "solution": "sol\ndo"
        },
        "coach": "L6의 두 단계를 반복에 넣었어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Count the Do Keys",
        "goal": "나머지가 0인 건반(도) 세기",
        "intro": "n % 7이 0이면 도야. count를 1 늘려.",
        "code": "count = 0\nfor n in [0, 5, 7]:\n    if n % 7 == 0:\n        count += 1\nprint(count)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "count": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "count": "0",
              "n": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "count": "0",
              "n": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "count": "1",
              "n": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "count": "1",
              "n": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "count": "1",
              "n": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "count": "1",
              "n": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "count": "1",
              "n": "7"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "count": "2",
              "n": "7"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "count": "2",
              "n": "7"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "건반 7, 8, 14, 20이면?",
          "code": "count = 0\nfor n in [7, 8, 14, 20]:\n    if n % 7 == 0:\n        count += 1\nprint(count)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "나머지가 0인 수를 찾아.",
            "7과 14야."
          ],
          "solution": "2"
        },
        "coach": "Unit 20의 짝수 확인(% 2 == 0)과 같은 모양이에요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Piano Machine",
        "goal": "나누는 수를 고치고, 나머지를 구하는 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Wrong Number",
            "guide": "7번과 14번 건반은 둘 다 do여야 하는데 re와 mi가 나와. 에러는 없어. 몇으로 나누고 있을까?",
            "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nfor n in [7, 14]:\n    idx = n % 6\n    print(notes[idx])",
            "inputs": [],
            "expected": "do\ndo",
            "hints": [
              "음은 몇 개마다 반복되지?",
              "% 6을 % ___로 고쳐."
            ],
            "solution": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\nfor n in [7, 14]:\n    idx = n % 7\n    print(notes[idx])"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Count Every Do",
            "guide": "0번부터 14번까지 건반 중 do가 몇 개인지 세어 봐. 빈칸(___) 줄에 건반 번호의 나머지를 idx에 담는 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\ncount = 0\nfor n in range(15):\n    ___\n    if notes[idx] == \"do\":\n        count += 1\nprint(count)",
            "inputs": [],
            "expected": "3",
            "hints": [
              "건반 번호 n을 7로 나눈 나머지가 필요해.",
              "idx = ___ % ___ 모양이야."
            ],
            "solution": "notes = [\"do\", \"re\", \"mi\", \"fa\", \"sol\", \"la\", \"si\"]\ncount = 0\nfor n in range(15):\n    idx = n % 7\n    if notes[idx] == \"do\":\n        count += 1\nprint(count)"
          }
        ],
        "celebrate": "피아노 기계 완성! 0, 7, 14번 건반이 모두 do야. 수학 4번과 같지?",
        "coach": "a는 에러 없이 음이 밀리는 버그예요. 피아노 레슨 때 건반 번호를 붙여 보면 더 재미있어요."
      }
    ]
  },
  {
    "id": "unit32",
    "number": 32,
    "title": "Sports Day Scoreboard",
    "titleKo": "운동회 점수판",
    "subject": "Sports & Math",
    "concepts": [
      "adding to a team",
      "adding after every game",
      "who is winning?",
      "a new team",
      "a tie"
    ],
    "theme": {
      "main": "#3a0f0f",
      "accent": "#ffd36b",
      "soft": "#561a1a"
    },
    "words": {
      "green": [
        "the color of grass",
        "초록색"
      ],
      "mistake": [
        "something done wrong",
        "실수"
      ],
      "paint": [
        "to put color on something",
        "칠하다"
      ],
      "prices": [
        "how much things cost",
        "가격들"
      ],
      "relay": [
        "a race where team members take turns",
        "이어달리기"
      ],
      "slow": [
        "not fast",
        "느린"
      ],
      "sports": [
        "games like running and ball games",
        "운동, 스포츠"
      ],
      "tie": [
        "the same score",
        "동점"
      ],
      "tug": [
        "a strong pull",
        "잡아당기기"
      ],
      "war": [
        "a big fight",
        "전쟁(줄다리기: tug of war)"
      ],
      "winners": [
        "people or teams who win",
        "이긴 사람들(팀들)"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Counts and Prices",
        "goal": "딕셔너리 세기, 가격 꺼내기, in 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit19",
            "code": "counts = {\"red\": 0}\ncounts[\"red\"] += 1\ncounts[\"red\"] += 1\nprint(counts[\"red\"])",
            "inputs": [],
            "expected": "2"
          },
          {
            "kind": "predict",
            "from": "unit30",
            "code": "menu = {\"satay\": 8, \"roti\": 4}\nprint(menu[\"roti\"])",
            "inputs": [],
            "expected": "4"
          },
          {
            "kind": "order",
            "from": "unit19",
            "prompt": "점수판에 red가 있으면 1을 더하게 놓아 봐. 더하는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "scores = {\"red\": 2}",
                "indent": 0
              },
              {
                "text": "if \"red\" in scores:",
                "indent": 0
              },
              {
                "text": "scores[\"red\"] += 1",
                "indent": 1
              },
              {
                "text": "print(scores[\"red\"])",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "3"
          }
        ],
        "coach": "Unit 19의 개수 세기를 오늘은 점수 더하기로 써요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Sports Day Scoreboard",
        "goal": "경기마다 팀 점수를 딕셔너리에 더하는 방법 알기",
        "paragraphs": [
          "It is sports day at school. The red team, the blue team and the green team play many games, like relay races and tug of war. The winner of each game gets 10 points. Who will win the whole day?",
          "Writing every score on paper is slow, and it is easy to make a mistake. A dictionary can be the scoreboard. The team name is the label, and the score is the value. After each game, add 10 to the winning team.",
          "Sometimes a team wins for the first time, and it is not on the board yet. Then Python must add the team first. At the end of the day, compare the scores to find the winner, or a tie."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to keep score for teams",
            "How to run faster",
            "How to paint a flag"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "10",
            "note": "경기 하나를 이기면 받는 점수"
          },
          null,
          null
        ],
        "keySentences": [
          "The winner of each game gets 10 points.",
          "The team name is the label, and the score is the value.",
          "Then Python must add the team first."
        ],
        "keyReasons": [
          "경기마다 이긴 팀이 10점을 받아.",
          "Unit 16의 딕셔너리를 점수판으로 써.",
          "없는 팀에 더하면 KeyError가 나. 먼저 등록해야 해."
        ],
        "coach": "운동회 점수는 가상 설정이에요. Unit 19의 '없으면 새로 만들고, 있으면 더하기'를 다시 써요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Team Points",
        "goal": "팀 점수 합과 차이 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "The red team gets 15, 20 and 10 points. How many points does it have?",
            "answers": [
              "45"
            ],
            "hint": "세 점수를 더해 봐.",
            "wrongHints": {
              "35": "마지막 10점도 빼먹지 말고 더해 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "Red has 45 points and blue has 38 points. What is the difference?",
            "answers": [
              "7"
            ],
            "hint": "45에서 38을 빼 봐.",
            "wrongHints": {
              "83": "두 팀 합계가 아니라 몇 점 차이인지 빼야 해."
            }
          },
          {
            "id": "q3",
            "prompt": "Red has 45, blue has 38 and green has 27. How many points in all?",
            "answers": [
              "110"
            ],
            "hint": "두 팀씩 차례로 더해 봐.",
            "wrongHints": {
              "83": "초록 팀 27점도 함께 더해 봐."
            }
          },
          {
            "id": "q4",
            "prompt": "Blue has 38 and red has 45. How many more points does blue need for a tie?",
            "answers": [
              "7"
            ],
            "hint": "같아지려면 차이만큼 필요해.",
            "wrongHints": {
              "8": "8점을 더하면 역전이야. 딱 동점이 되는 점수만 구해 봐."
            }
          },
          {
            "id": "q5",
            "prompt": "Three teams have 30, 45 and 15 points. What is the average?",
            "answers": [
              "30"
            ],
            "hint": "모두 더한 뒤 3으로 나눠 봐.",
            "wrongHints": {
              "90": "다 더한 뒤 팀 수(3)로 나눠야 평균이야."
            }
          }
        ],
        "coach": "4번은 '동점'과 '역전'을 구별하는 문제예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Add to a Team",
        "goal": "팀 점수에 더하기",
        "explain": "scores[\"red\"] += 5 adds 5 to the red team's score.",
        "example": "scores = {\"red\": 10, \"blue\": 8}\nscores[\"red\"] += 5\nprint(scores[\"red\"])",
        "predicts": [
          {
            "code": "scores = {\"red\": 10, \"blue\": 8}\nscores[\"blue\"] += 10\nprint(scores[\"blue\"])",
            "inputs": [],
            "expected": "18"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "두 번 더하면?",
          "code": "scores = {\"red\": 0}\nscores[\"red\"] += 10\nscores[\"red\"] += 10\nprint(scores[\"red\"])",
          "inputs": [],
          "expected": "20",
          "hints": [
            "0에 10을 두 번 더해.",
            "20이야."
          ],
          "solution": "20"
        },
        "coach": "Unit 19의 counts[x] += 1과 같은 모양이에요. 1 대신 점수를 더해요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "After Every Game",
        "goal": "경기 결과 목록으로 점수 더하기",
        "explain": "Loop over the list of winners. Add 10 to each winner's score.",
        "example": "scores = {\"red\": 0, \"blue\": 0}\nfor t in [\"red\", \"blue\", \"red\"]:\n    scores[t] += 10\nprint(scores[\"red\"])",
        "predicts": [
          {
            "code": "scores = {\"red\": 0, \"blue\": 0}\nfor t in [\"blue\", \"blue\", \"red\"]:\n    scores[t] += 10\nprint(scores[\"blue\"])",
            "inputs": [],
            "expected": "20"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "red의 점수를 모두 보여 주면?",
          "code": "scores = {\"red\": 0, \"blue\": 0}\nfor t in [\"red\", \"red\", \"red\"]:\n    scores[t] += 10\nprint(scores[\"red\"], scores[\"blue\"])",
          "inputs": [],
          "expected": "30 0",
          "hints": [
            "red가 세 번 이겼어.",
            "blue는 0 그대로야."
          ],
          "solution": "30 0"
        },
        "coach": "t가 팀 이름표 역할을 해요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Who Is Winning?",
        "goal": "두 팀 점수 비교하기 · True나 False로 답해",
        "explain": "Compare two scores with > or <.",
        "example": "scores = {\"red\": 30, \"blue\": 25}\nprint(scores[\"red\"] > scores[\"blue\"])",
        "predicts": [
          {
            "code": "scores = {\"red\": 20, \"blue\": 35}\nprint(scores[\"red\"] > scores[\"blue\"])",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "점수 차이는?",
          "code": "scores = {\"red\": 30, \"blue\": 25}\nprint(scores[\"red\"] - scores[\"blue\"])",
          "inputs": [],
          "expected": "5",
          "hints": [
            "30에서 25를 빼.",
            "5야."
          ],
          "solution": "5"
        },
        "coach": "값을 꺼낸 다음에는 숫자처럼 비교하고 뺄 수 있어요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "A New Team",
        "goal": "점수판에 새 팀 등록하기",
        "explain": "To add a new team, give the new label a value with =.",
        "example": "scores = {\"red\": 10}\nt = \"blue\"\nscores[t] = 5\nprint(scores[\"blue\"])",
        "predicts": [
          {
            "code": "scores = {\"red\": 10}\nscores[\"green\"] = 10\nprint(len(scores))",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "green이 점수판에 있을까?",
          "code": "scores = {\"red\": 10}\nprint(\"green\" in scores)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "점수판에는 red만 있어.",
            "그래서 False야."
          ],
          "solution": "False"
        },
        "coach": "Unit 16에서 이름표를 추가한 방법이에요. 등록하기 전에 += 를 쓰면 KeyError가 나요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "A Tie",
        "goal": "두 팀이 동점인지 확인하기",
        "explain": "If two scores are equal, it is a tie.",
        "example": "scores = {\"red\": 20, \"blue\": 20}\nif scores[\"red\"] == scores[\"blue\"]:\n    print(\"tie\")",
        "predicts": [
          {
            "code": "scores = {\"red\": 20, \"blue\": 30}\nif scores[\"red\"] == scores[\"blue\"]:\n    print(\"tie\")\nprint(\"end\")",
            "inputs": [],
            "expected": "end"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "!= 로 물어보면?",
          "code": "scores = {\"red\": 20, \"blue\": 30}\nprint(scores[\"red\"] != scores[\"blue\"])",
          "inputs": [],
          "expected": "True",
          "hints": [
            "!= 는 '다르다'야.",
            "20과 30은 달라서 True야."
          ],
          "solution": "True"
        },
        "coach": "Unit 15의 != 를 다시 써요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Game After Game",
        "goal": "경기마다 팀 점수 더하기",
        "intro": "t가 이긴 팀이야. scores[t]에 5를 더하고, 마지막에 red의 점수를 ans에 담아.",
        "code": "scores = {\"red\": 0, \"blue\": 0}\nfor t in [\"red\", \"blue\", \"red\"]:\n    scores[t] += 5\nans = scores[\"red\"]\nprint(ans)",
        "inputs": [],
        "expected": "10",
        "trace": [
          {
            "line": 1,
            "vars": {
              "scores": "{'red': 0, 'blue': 0}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "scores": "{'red': 0, 'blue': 0}",
              "t": "red"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "scores": "{'red': 5, 'blue': 0}",
              "t": "red"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "scores": "{'red': 5, 'blue': 0}",
              "t": "blue"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "scores": "{'red': 5, 'blue': 5}",
              "t": "blue"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "scores": "{'red': 5, 'blue': 5}",
              "t": "red"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "scores": "{'red': 10, 'blue': 5}",
              "t": "red"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "scores": "{'red': 10, 'blue': 5}",
              "t": "red",
              "ans": "10"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "scores": "{'red': 10, 'blue': 5}",
              "t": "red",
              "ans": "10"
            },
            "output": "10",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "결과가 blue, blue, red면 ans는?",
          "code": "scores = {\"red\": 0, \"blue\": 0}\nfor t in [\"blue\", \"blue\", \"red\"]:\n    scores[t] += 5\nans = scores[\"red\"]\nprint(ans)",
          "inputs": [],
          "expected": "5",
          "hints": [
            "red는 한 번 이겼어.",
            "5야."
          ],
          "solution": "5"
        },
        "coach": "점수판(딕셔너리)이 바뀌는 줄은 지켜보기만 하고, t와 ans를 예측해요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "The Winner",
        "goal": "마지막 경기 뒤 이긴 팀 정하기",
        "intro": "red가 10점을 더 받아. red가 blue보다 크면 win은 1, 아니면 2야.",
        "code": "scores = {\"red\": 10, \"blue\": 15}\nscores[\"red\"] += 10\nred = scores[\"red\"]\nif red > scores[\"blue\"]:\n    win = 1\nelse:\n    win = 2\nprint(win)",
        "inputs": [],
        "expected": "1",
        "trace": [
          {
            "line": 1,
            "vars": {
              "scores": "{'red': 10, 'blue': 15}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "scores": "{'red': 20, 'blue': 15}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "scores": "{'red': 20, 'blue': 15}",
              "red": "20"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "scores": "{'red': 20, 'blue': 15}",
              "red": "20"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "scores": "{'red': 20, 'blue': 15}",
              "red": "20",
              "win": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 8,
            "vars": {
              "scores": "{'red': 20, 'blue': 15}",
              "red": "20",
              "win": "1"
            },
            "output": "1",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "red가 5점만 더 받으면 win은?",
          "code": "scores = {\"red\": 10, \"blue\": 15}\nscores[\"red\"] += 5\nred = scores[\"red\"]\nif red > scores[\"blue\"]:\n    win = 1\nelse:\n    win = 2\nprint(win)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "red는 15, blue는 15야.",
            "같으면 크지 않아서 else로 가."
          ],
          "solution": "2"
        },
        "coach": "L5의 비교를 if/else로 썼어요. 1은 red, 2는 blue를 뜻해요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: Sports Day",
        "goal": "이름 오타를 고치고, 이미 있는 팀에 점수를 더하는 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Which Board?",
            "guide": "경기 결과로 점수를 더하는데 NameError가 나. 에러 메시지에 나온 이름을 첫 줄의 이름과 비교해 봐.",
            "code": "scores = {\"red\": 0, \"blue\": 0}\nfor t in [\"red\", \"blue\", \"red\"]:\n    score[t] += 10\nprint(scores[\"red\"])",
            "inputs": [],
            "expected": "20",
            "hints": [
              "점수판의 이름은 무엇이지? 글자 하나까지 같아야 해.",
              "score에 빠진 글자를 넣어."
            ],
            "solution": "scores = {\"red\": 0, \"blue\": 0}\nfor t in [\"red\", \"blue\", \"red\"]:\n    scores[t] += 10\nprint(scores[\"red\"])"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Add or Make",
            "guide": "빈 점수판에서 시작해. 이미 있는 팀이면 10점을 더하고, 처음 나온 팀이면 10점으로 등록해. 빈칸(___) 줄에 더하는 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "scores = {}\nfor t in [\"red\", \"blue\", \"red\", \"green\", \"red\"]:\n    if t in scores:\n        ___\n    else:\n        scores[t] = 10\nprint(scores[\"red\"])",
            "inputs": [],
            "expected": "30",
            "hints": [
              "이미 점수판에 있는 팀이니까 기존 점수에 더하면 돼.",
              "scores[___] += ___ 모양이야."
            ],
            "solution": "scores = {}\nfor t in [\"red\", \"blue\", \"red\", \"green\", \"red\"]:\n    if t in scores:\n        scores[t] += 10\n    else:\n        scores[t] = 10\nprint(scores[\"red\"])"
          }
        ],
        "celebrate": "운동회 점수판 완성! red가 세 번 이겨서 30점이야.",
        "coach": "a는 실제로 NameError(없는 이름)가 나요. b는 Unit 19 미션과 같은 '있으면 더하고 없으면 만들기'예요."
      }
    ]
  },
  {
    "id": "unit33",
    "number": 33,
    "title": "What Day Is It?",
    "titleKo": "무슨 요일일까",
    "subject": "Calendars & Math",
    "concepts": [
      "a list of days",
      "days later with % 7",
      "into the next week",
      "the name of the day",
      "is it the weekend?"
    ],
    "theme": {
      "main": "#10303a",
      "accent": "#9effe8",
      "soft": "#1a4752"
    },
    "words": {
      "brings": [
        "takes something to a place",
        "가져오다, 되돌리다"
      ],
      "calendar": [
        "a chart of days and months",
        "달력"
      ],
      "clock": [
        "a thing that shows the time",
        "시계"
      ],
      "dates": [
        "days of the month",
        "날짜들"
      ],
      "monday": [
        "the day after Sunday",
        "월요일"
      ],
      "party": [
        "a time when people have fun together",
        "파티"
      ],
      "piano": [
        "a music instrument with black and white keys",
        "피아노"
      ],
      "saturday": [
        "the day after Friday",
        "토요일"
      ],
      "sunday": [
        "the day after Saturday",
        "일요일"
      ],
      "thursday": [
        "the day after Wednesday",
        "목요일"
      ],
      "trick": [
        "a clever way to do something",
        "요령, 비법"
      ],
      "tuesday": [
        "the day after Monday",
        "화요일"
      ],
      "wednesday": [
        "the day after Tuesday",
        "수요일"
      ],
      "weekend": [
        "Saturday and Sunday",
        "주말"
      ],
      "weekends": [
        "Saturdays and Sundays",
        "주말들"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Remainders and Rules",
        "goal": "% 7 순환, or 규칙, 리스트 번호",
        "items": [
          {
            "kind": "predict",
            "from": "unit31",
            "code": "print(9 % 7)",
            "inputs": [],
            "expected": "2"
          },
          {
            "kind": "predict",
            "from": "unit21",
            "code": "d = \"Sun\"\nprint(d == \"Sat\" or d == \"Sun\")",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "order",
            "from": "unit7",
            "prompt": "리스트의 0번을 보여 주게 놓아 봐. 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "days = [\"Mon\", \"Tue\"]",
                "indent": 0
              },
              {
                "text": "print(days[0])",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "Mon"
          }
        ],
        "coach": "Unit 31의 % 7을 이번에는 요일에 써요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: A Calendar Puzzle",
        "goal": "오늘 요일 번호에 날짜를 더하고 % 7로 요일을 찾는 방법 알기",
        "paragraphs": [
          "A week has 7 days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday. After Sunday, Monday comes again. The days go around and around, just like the notes on a piano.",
          "Let's number the days from 0. Monday is 0, Tuesday is 1, and Sunday is 6. To find the day 10 days after Tuesday, add 1 and 10 to get 11. Then find 11 % 7, which is 4. Day 4 is Friday.",
          "This trick works for any number of days. 35 days is exactly 5 weeks, so 35 days after Tuesday is Tuesday again. You can also count how many weekend days are coming."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to find a day of the week",
            "How to make a clock",
            "How to plan a party"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "7",
            "note": "한 주의 날 수"
          },
          {
            "number": "10",
            "note": "화요일에서 지나는 날 수"
          },
          {
            "number": "35",
            "note": "정확히 5주가 되는 날 수"
          }
        ],
        "keySentences": [
          "After Sunday, Monday comes again.",
          "Then find 11 % 7, which is 4.",
          "35 days is exactly 5 weeks, so 35 days after Tuesday is Tuesday again."
        ],
        "keyReasons": [
          "요일도 피아노 음처럼 7개가 반복돼.",
          "더한 다음 7로 나눈 나머지가 요일 번호야.",
          "7의 배수만큼 지나면 같은 요일로 돌아와."
        ],
        "coach": "월요일을 0번으로 세요. 캠프 날짜로 '귀국 날은 무슨 요일?' 같은 문제를 만들어 봐도 좋아요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Count the Days",
        "goal": "요일 번호와 주 수 구하기 · 숫자만 입력해 봐 (0=월, 1=화 … 6=일)",
        "questions": [
          {
            "id": "q1",
            "prompt": "Wednesday is day 2. What day number is 3 days later?",
            "answers": [
              "5"
            ],
            "hint": "2에 3을 더해 봐.",
            "wrongHints": {
              "6": "2 + 3 = 5야. 0부터 시작하는 번호를 확인해 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "Tuesday is day 1. What day number is 10 days later?",
            "answers": [
              "4"
            ],
            "hint": "(1 + 10)을 7로 나눈 나머지야.",
            "wrongHints": {
              "11": "요일은 7개뿐이라 11을 7로 나눈 나머지를 구해야 해.",
              "3": "10 % 7은 3이고, 화요일(1)도 더해야 해."
            }
          },
          {
            "id": "q3",
            "prompt": "Tuesday is day 1. What day number is 35 days later?",
            "answers": [
              "1"
            ],
            "hint": "35는 7로 나누어떨어져.",
            "wrongHints": {
              "0": "35는 7의 배수라서 원래 요일인 1(화요일)로 돌아와."
            }
          },
          {
            "id": "q4",
            "prompt": "In exactly 14 days, how many days are Saturday or Sunday?",
            "answers": [
              "4"
            ],
            "hint": "한 주에 주말은 이틀이야.",
            "wrongHints": {
              "2": "1주에 토·일 2일이니까 2주에는 2 × 2일이야."
            }
          },
          {
            "id": "q5",
            "prompt": "How many weeks are 35 days?",
            "answers": [
              "5"
            ],
            "hint": "35를 7로 나눠 봐.",
            "wrongHints": {
              "7": "1주가 7일이야. 35를 7로 나눠 봐."
            }
          }
        ],
        "coach": "2번에서 11을 쓰면 7로 나누는 걸 빠뜨린 거예요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "A List of Days",
        "goal": "요일 리스트에서 꺼내기",
        "explain": "Put the days in a list. Monday is number 0.",
        "example": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nprint(days[0])",
        "predicts": [
          {
            "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nprint(days[5])",
            "inputs": [],
            "expected": "Sat"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "마지막 요일은?",
          "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nprint(days[6])",
          "inputs": [],
          "expected": "Sun",
          "hints": [
            "7개 중 마지막은 6번이야.",
            "Sun이야."
          ],
          "solution": "Sun"
        },
        "coach": "Unit 31의 음 리스트와 같은 모양이에요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Days Later",
        "goal": "며칠 뒤의 요일 번호 구하기",
        "explain": "Add the days, then use % 7 to stay between 0 and 6.",
        "example": "start = 2\nafter = (start + 3) % 7\nprint(after)",
        "predicts": [
          {
            "code": "start = 0\nafter = (start + 9) % 7\nprint(after)",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "괄호가 없으면 어떻게 될까?",
          "code": "start = 5\nprint(start + 4 % 7)",
          "inputs": [],
          "expected": "9",
          "hints": [
            "% 는 + 보다 먼저 계산돼. 4 % 7은 4야.",
            "5 + 4 = 9야. 요일 번호(0~6)가 아니지?"
          ],
          "solution": "9"
        },
        "coach": "괄호로 더하기를 먼저 해요. 도전은 괄호를 빼면 9처럼 요일 번호가 아닌 수가 나온다는 걸 보여 줘요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Into Next Week",
        "goal": "다음 주로 넘어가는 요일 번호",
        "explain": "If the sum is 7 or more, % 7 brings it back into this week's numbers.",
        "example": "start = 5\nafter = (start + 4) % 7\nprint(after)",
        "predicts": [
          {
            "code": "start = 6\nafter = (start + 1) % 7\nprint(after)",
            "inputs": [],
            "expected": "0"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "14일 뒤는?",
          "code": "start = 3\nprint((start + 14) % 7)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "14일은 정확히 2주야.",
            "같은 요일로 돌아와."
          ],
          "solution": "3"
        },
        "coach": "6(일요일) 다음은 0(월요일)이에요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "The Day's Name",
        "goal": "요일 번호로 이름 꺼내기",
        "explain": "Find the day number, then use it in the days list.",
        "example": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nidx = (4 + 5) % 7\nprint(days[idx])",
        "predicts": [
          {
            "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nidx = (1 + 10) % 7\nprint(days[idx])",
            "inputs": [],
            "expected": "Fri"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "토요일(5)에서 2일 뒤는?",
          "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nprint(days[(5 + 2) % 7])",
          "inputs": [],
          "expected": "Mon",
          "hints": [
            "5 + 2는 7이야.",
            "7 % 7은 0, 월요일이야."
          ],
          "solution": "Mon"
        },
        "coach": "Unit 31 L6과 같은 두 단계예요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Weekend?",
        "goal": "주말인지 확인하기 · True나 False로 답해",
        "explain": "A day is a weekend day if it is Saturday or Sunday.",
        "example": "d = \"Sat\"\nprint(d == \"Sat\" or d == \"Sun\")",
        "predicts": [
          {
            "code": "d = \"Mon\"\nprint(d == \"Sat\" or d == \"Sun\")",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "and로 바꾸면?",
          "code": "d = \"Sat\"\nprint(d == \"Sat\" and d == \"Sun\")",
          "inputs": [],
          "expected": "False",
          "hints": [
            "하루가 토요일이면서 일요일일 수 있을까?",
            "그래서 False야."
          ],
          "solution": "False"
        },
        "coach": "도전이 미션 a의 버그와 이어져요. and로는 주말을 하나도 못 찾아요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Two Dates",
        "goal": "며칠 뒤의 요일 이름 보여 주기",
        "intro": "금요일(4)에서 시작해. add만큼 지난 요일 번호 idx를 구하고 이름을 보여 줘.",
        "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nstart = 4\nfor add in [2, 5]:\n    idx = (start + add) % 7\n    print(days[idx])",
        "inputs": [],
        "expected": "Sun\nWed",
        "trace": [
          {
            "line": 1,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "start": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "start": "4",
              "add": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "start": "4",
              "add": "2",
              "idx": "6"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "start": "4",
              "add": "2",
              "idx": "6"
            },
            "output": "Sun",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "start": "4",
              "add": "5",
              "idx": "6"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "start": "4",
              "add": "5",
              "idx": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "start": "4",
              "add": "5",
              "idx": "2"
            },
            "output": "Wed",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3일 뒤와 7일 뒤는?",
          "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nstart = 4\nfor add in [3, 7]:\n    idx = (start + add) % 7\n    print(days[idx])",
          "inputs": [],
          "expected": "Mon\nFri",
          "hints": [
            "(4 + 3) % 7과 (4 + 7) % 7을 구해 봐.",
            "0은 Mon, 4는 Fri야."
          ],
          "solution": "Mon\nFri"
        },
        "coach": "L4와 L6을 반복으로 합쳤어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Weekend Counter",
        "goal": "주말 날짜 세기",
        "intro": "i % 7로 요일을 찾고, 토요일이나 일요일이면 weekends를 1 늘려.",
        "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nweekends = 0\nfor i in [5, 7]:\n    d = days[i % 7]\n    if d == \"Sat\" or d == \"Sun\":\n        weekends += 1\nprint(weekends)",
        "inputs": [],
        "expected": "1",
        "trace": [
          {
            "line": 1,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "0",
              "i": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "0",
              "i": "5",
              "d": "Sat"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "0",
              "i": "5",
              "d": "Sat"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "1",
              "i": "5",
              "d": "Sat"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "1",
              "i": "7",
              "d": "Sat"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "1",
              "i": "7",
              "d": "Mon"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "1",
              "i": "7",
              "d": "Mon"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "days": "['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']",
              "weekends": "1",
              "i": "7",
              "d": "Mon"
            },
            "output": "1",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "i가 5, 6, 7이면?",
          "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nweekends = 0\nfor i in [5, 6, 7]:\n    d = days[i % 7]\n    if d == \"Sat\" or d == \"Sun\":\n        weekends += 1\nprint(weekends)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "5는 Sat, 6은 Sun, 7은 Mon이야.",
            "주말은 두 번이야."
          ],
          "solution": "2"
        },
        "coach": "L7의 or와 Unit 9의 개수 세기를 합쳤어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Calendar Machine",
        "goal": "and를 or로 고치고, 요일 번호 식 채우기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "No Weekends?",
            "guide": "2주 동안 주말이 며칠인지 세는데 0이 나와. 에러는 없어. 주말을 확인하는 줄을 L7 도전과 비교해 봐.",
            "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nweekends = 0\nfor i in range(14):\n    d = days[i % 7]\n    if d == \"Sat\" and d == \"Sun\":\n        weekends += 1\nprint(weekends)",
            "inputs": [],
            "expected": "4",
            "hints": [
              "하루가 토요일이면서 일요일일 수 있을까?",
              "and를 ___로 바꿔."
            ],
            "solution": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nweekends = 0\nfor i in range(14):\n    d = days[i % 7]\n    if d == \"Sat\" or d == \"Sun\":\n        weekends += 1\nprint(weekends)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Any Number of Days",
            "guide": "화요일(1)에서 6일, 10일, 35일 뒤의 요일을 보여 줘. 빈칸(___)에 요일 번호를 구하는 식을 써 봐. 빈칸을 먼저 채우고 실행해.",
            "code": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nstart = 1\nfor add in [6, 10, 35]:\n    idx = ___\n    print(days[idx])",
            "inputs": [],
            "expected": "Mon\nFri\nTue",
            "hints": [
              "시작 요일 번호와 지나는 날을 더한 다음 7로 나눈 나머지야.",
              "idx = (___ + ___) % 7 모양이야."
            ],
            "solution": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\nstart = 1\nfor add in [6, 10, 35]:\n    idx = (start + add) % 7\n    print(days[idx])"
          }
        ],
        "celebrate": "달력 기계 완성! 35일 뒤는 다시 화요일이야. 정확히 5주거든.",
        "coach": "a는 에러 없이 0이 나오는 버그예요. b의 Mon, Fri, Tue가 나오면 성공이에요."
      }
    ]
  },
  {
    "id": "unit34",
    "number": 34,
    "title": "Pond Fish Model",
    "titleKo": "연못 물고기 모델",
    "subject": "Nature & Math",
    "concepts": [
      "doubling each month",
      "a top limit with if",
      "a top limit with min",
      "growing to a goal",
      "a time limit with and"
    ],
    "theme": {
      "main": "#0d3326",
      "accent": "#7cf2c5",
      "soft": "#164a39"
    },
    "words": {
      "limit": [
        "the most that is allowed",
        "한계, 상한"
      ],
      "limits": [
        "the most that is allowed",
        "한계들"
      ],
      "model": [
        "a simple copy that shows how something works",
        "모델(본뜬 것)"
      ],
      "past": [
        "beyond, more than",
        "~을 넘어"
      ],
      "pond": [
        "a small lake",
        "연못"
      ],
      "ponds": [
        "small lakes",
        "연못들"
      ],
      "simple": [
        "easy, not hard",
        "간단한"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Double and Limit",
        "goal": "두 배 while, min, while 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit23",
            "code": "b = 1\nwhile b < 10:\n    b = b * 2\nprint(b)",
            "inputs": [],
            "expected": "16"
          },
          {
            "kind": "predict",
            "from": "unit29",
            "code": "print(min(60, 50))",
            "inputs": [],
            "expected": "50"
          },
          {
            "kind": "order",
            "from": "unit18",
            "prompt": "5에서 시작해 20 이상이 될 때까지 두 배로 해 봐. 두 배 하는 줄만 → 한 번 눌러 줘.",
            "lines": [
              {
                "text": "fish = 5",
                "indent": 0
              },
              {
                "text": "while fish < 20:",
                "indent": 0
              },
              {
                "text": "fish = fish * 2",
                "indent": 1
              },
              {
                "text": "print(fish)",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "20"
          }
        ],
        "coach": "오늘은 두 배로 늘다가 어느 순간 멈추는 모델을 만들어요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Fish in a Pond",
        "goal": "두 배로 늘다가 연못의 한계에서 멈추는 모델 알기",
        "paragraphs": [
          "A small pond has 10 fish. Every month, the number of fish doubles. After one month there are 20, then 40, then 80. If this went on forever, the pond would be full of fish. But that cannot really happen.",
          "The pond only has enough food and space for 100 fish. This number is called the limit. When the fish would grow past the limit, the number stays at 100 instead. Python can check the limit with an if.",
          "This is a simple model, not a real pond. Real ponds have many other things going on. But a model helps us ask good questions. How many months until the pond is full? What happens if we start with 5 fish?"
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How a model shows growth with a limit",
            "How to catch fish",
            "How to dig a pond"
          ],
          "answer": 0
        },
        "numberNotes": [
          {
            "number": "10",
            "note": "처음 물고기 수"
          },
          {
            "number": "100",
            "note": "연못이 버틸 수 있는 최대 물고기 수"
          },
          {
            "number": "5",
            "note": "다른 실험에서 시작할 물고기 수"
          }
        ],
        "keySentences": [
          "Every month, the number of fish doubles.",
          "When the fish would grow past the limit, the number stays at 100 instead.",
          "This is a simple model, not a real pond."
        ],
        "keyReasons": [
          "Unit 23의 두 배 폭증과 같아.",
          "상한(한계)을 넘으면 100으로 맞춰.",
          "모델은 현실을 단순하게 흉내 낸 거라는 걸 알려 줘."
        ],
        "coach": "글 3문단처럼 단순한 모델이라는 점을 꼭 짚어 주세요. 실제 생태계는 훨씬 복잡해요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Months and Limits",
        "goal": "두 배로 늘 때와 상한이 있을 때 물고기 수 구하기 · 숫자만 입력해 봐",
        "questions": [
          {
            "id": "q1",
            "prompt": "There are 10 fish. They double every month. How many fish after 3 months?",
            "answers": [
              "80"
            ],
            "hint": "10, 20, …처럼 세 번 두 배로 해 봐.",
            "wrongHints": {
              "60": "매달 20씩 더하는 게 아니라 2배(10→20→40→80)야.",
              "40": "2달이 아니라 3달 뒤야. 한 번 더 2배 해 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "Next month, 80 fish would become 160. The limit is 100. How many fish are there really?",
            "answers": [
              "100"
            ],
            "hint": "상한을 넘으면 상한으로 맞춰.",
            "wrongHints": {
              "160": "연못 상한 100을 넘으면 100마리까지만 살 수 있어."
            }
          },
          {
            "id": "q3",
            "prompt": "Starting with 10 fish, after how many months does the pond reach 100 fish?",
            "answers": [
              "4"
            ],
            "hint": "80 다음 달에 상한에 닿아.",
            "wrongHints": {
              "3": "3달 뒤엔 80마리라 아직 100마리가 안 됐어."
            }
          },
          {
            "id": "q4",
            "prompt": "What is the difference between 160 and the limit of 100?",
            "answers": [
              "60"
            ],
            "hint": "160에서 100을 빼 봐.",
            "wrongHints": {
              "260": "더하는 게 아니라 160에서 100을 빼야 해."
            }
          },
          {
            "id": "q5",
            "prompt": "Starting with 5 fish and doubling, after how many months are there at least 100 fish?",
            "answers": [
              "5"
            ],
            "hint": "5, 10, 20, …처럼 적어 봐.",
            "wrongHints": {
              "4": "5→10→20→40→80이라 4달째엔 80마리야. 한 달 더 필요해."
            }
          }
        ],
        "coach": "3번과 5번은 시작 수가 바뀌면 걸리는 달이 바뀌는 걸 확인해요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Double It",
        "goal": "두 배로 늘리기",
        "explain": "fish = fish * 2 doubles the number of fish.",
        "example": "fish = 10\nfish = fish * 2\nprint(fish)",
        "predicts": [
          {
            "code": "fish = 10\nfish = fish * 2\nfish = fish * 2\nprint(fish)",
            "inputs": [],
            "expected": "40"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "세 달 동안 두 배로 하면?",
          "code": "fish = 10\nfor m in range(3):\n    fish = fish * 2\nprint(fish)",
          "inputs": [],
          "expected": "80",
          "hints": [
            "10, 20, 40, … 다음은?",
            "80이야."
          ],
          "solution": "80"
        },
        "coach": "Unit 23의 기계 B와 같아요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Top Limit with if",
        "goal": "상한을 넘으면 상한으로 맞추기",
        "explain": "If the number goes past the limit, set it to the limit.",
        "example": "fish = 60\nif fish > 50:\n    fish = 50\nprint(fish)",
        "predicts": [
          {
            "code": "fish = 40\nif fish > 50:\n    fish = 50\nprint(fish)",
            "inputs": [],
            "expected": "40"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "딱 50이면?",
          "code": "fish = 50\nif fish > 50:\n    fish = 40\nprint(fish)",
          "inputs": [],
          "expected": "50",
          "hints": [
            "50 > 50은 True일까?",
            "False라서 그대로 50이야."
          ],
          "solution": "50"
        },
        "coach": "상한보다 작거나 같으면 그대로 둬요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Top Limit with min",
        "goal": "min으로 상한 맞추기",
        "explain": "min(fish, 50) picks the smaller number, so the fish can never be more than 50.",
        "example": "fish = 60\nfish = min(fish, 50)\nprint(fish)",
        "predicts": [
          {
            "code": "fish = 30\nfish = min(fish, 50)\nprint(fish)",
            "inputs": [],
            "expected": "30"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "두 배 한 뒤 상한 100을 적용하면?",
          "code": "fish = 80\nfish = min(fish * 2, 100)\nprint(fish)",
          "inputs": [],
          "expected": "100",
          "hints": [
            "80 × 2는 160이야.",
            "160과 100 중 작은 값이야."
          ],
          "solution": "100"
        },
        "coach": "L4의 if와 같은 일을 한 줄로 해요. 둘 다 써도 돼요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Grow to a Goal",
        "goal": "목표에 닿을 때까지 두 배로 하기",
        "explain": "while fish < 20 keeps doubling until there are at least 20 fish.",
        "example": "fish = 5\nwhile fish < 20:\n    fish = fish * 2\nprint(fish)",
        "predicts": [
          {
            "code": "fish = 3\nwhile fish < 20:\n    fish = fish * 2\nprint(fish)",
            "inputs": [],
            "expected": "24"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "처음부터 30이면?",
          "code": "fish = 30\nwhile fish < 20:\n    fish = fish * 2\nprint(fish)",
          "inputs": [],
          "expected": "30",
          "hints": [
            "30 < 20은 True일까?",
            "처음부터 False라서 한 번도 안 늘어."
          ],
          "solution": "30"
        },
        "coach": "Unit 23 L6과 같은 모양이에요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "A Time Limit",
        "goal": "and로 물고기 수와 달 수를 함께 확인하기 · True나 False로 답해",
        "explain": "Use and to keep going only while both rules are true.",
        "example": "fish = 40\nmonths = 2\nprint(fish < 100 and months < 2)",
        "predicts": [
          {
            "code": "fish = 40\nmonths = 1\nprint(fish < 100 and months < 2)",
            "inputs": [],
            "expected": "True"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "물고기가 상한에 닿았어. 무엇이 나올까?",
          "code": "fish = 100\nmonths = 1\nprint(fish < 100 and months < 2)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "100 < 100은 True일까?",
            "하나가 False라서 False야."
          ],
          "solution": "False"
        },
        "coach": "L9에서 이 조건을 while에 써요. Unit 23 L9와 같아요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Up to the Limit",
        "goal": "두 배로 늘다가 상한에서 멈추기",
        "intro": "두 배로 한 뒤 50을 넘으면 50으로 맞춰. fish가 어떻게 바뀌는지 따라가 봐.",
        "code": "fish = 15\nwhile fish < 50:\n    fish = fish * 2\n    if fish > 50:\n        fish = 50\nprint(fish)",
        "inputs": [],
        "expected": "50",
        "trace": [
          {
            "line": 1,
            "vars": {
              "fish": "15"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "fish": "15"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "fish": "30"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "fish": "30"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "fish": "30"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "fish": "60"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "fish": "60"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "fish": "50"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "fish": "50"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "fish": "50"
            },
            "output": "50",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "10에서 시작하면?",
          "code": "fish = 10\nwhile fish < 50:\n    fish = fish * 2\n    if fish > 50:\n        fish = 50\nprint(fish)",
          "inputs": [],
          "expected": "50",
          "hints": [
            "10, 20, 40, 80…",
            "80은 50을 넘어서 50이 돼."
          ],
          "solution": "50"
        },
        "coach": "L4의 상한 if를 while 안에 넣었어요. 60이 되었다가 50으로 맞춰지는 순간을 봐 주세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Two Months Only",
        "goal": "물고기 수와 달 수 두 조건으로 멈추기",
        "intro": "물고기가 100보다 적고, 달 수가 2보다 적은 동안만 두 배로 해.",
        "code": "fish = 10\nmonths = 0\nwhile fish < 100 and months < 2:\n    fish = fish * 2\n    months += 1\nprint(fish)",
        "inputs": [],
        "expected": "40",
        "trace": [
          {
            "line": 1,
            "vars": {
              "fish": "10"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "fish": "10",
              "months": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "fish": "10",
              "months": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "fish": "20",
              "months": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "fish": "20",
              "months": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "fish": "20",
              "months": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "fish": "40",
              "months": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "fish": "40",
              "months": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "fish": "40",
              "months": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 6,
            "vars": {
              "fish": "40",
              "months": "2"
            },
            "output": "40",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "3달까지 하면?",
          "code": "fish = 10\nmonths = 0\nwhile fish < 100 and months < 3:\n    fish = fish * 2\n    months += 1\nprint(fish)",
          "inputs": [],
          "expected": "80",
          "hints": [
            "10, 20, 40, … 다음은?",
            "80이야."
          ],
          "solution": "80"
        },
        "coach": "L7의 and를 while에 썼어요. 40에서 멈추는 이유는 달 수 규칙이에요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: The Pond Model",
        "goal": "빠진 쌍점을 고치고, 상한을 넘으면 맞추는 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Missing Colon",
            "guide": "물고기가 80마리가 될 때까지 몇 달인지 세는데 SyntaxError가 나. while 줄을 L6과 비교해 봐.",
            "code": "fish = 10\nmonths = 0\nwhile fish < 80\n    fish = fish * 2\n    months += 1\nprint(months)",
            "inputs": [],
            "expected": "3",
            "hints": [
              "while 줄 끝에는 무엇이 있어야 하지?",
              "while fish < 80 끝에 :를 붙여."
            ],
            "solution": "fish = 10\nmonths = 0\nwhile fish < 80:\n    fish = fish * 2\n    months += 1\nprint(months)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Full Pond",
            "guide": "10마리가 상한 100마리에 닿을 때까지 몇 달인지 세어 봐. 빈칸(___) 줄에 물고기 수를 상한으로 맞추는 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "fish = 10\ncap = 100\nmonths = 0\nwhile fish < cap:\n    fish = fish * 2\n    if fish > cap:\n        ___\n    months += 1\nprint(months, fish)",
            "inputs": [],
            "expected": "4 100",
            "hints": [
              "물고기가 cap을 넘었으니 cap으로 맞춰야 해.",
              "fish = ___ 모양이야."
            ],
            "solution": "fish = 10\ncap = 100\nmonths = 0\nwhile fish < cap:\n    fish = fish * 2\n    if fish > cap:\n        fish = cap\n    months += 1\nprint(months, fish)"
          }
        ],
        "celebrate": "연못 모델 완성! 4달 만에 100마리로 가득 찼어. 시작 수를 5로 바꾸면 몇 달일지 예측하고 돌려 봐!",
        "coach": "a는 실제로 SyntaxError가 나요. b가 끝나면 fish = 10을 5로 바꿔 실험해 보게 해 주세요(정답 5달)."
      }
    ]
  },
  {
    "id": "unit35",
    "number": 35,
    "title": "My Camp Lab",
    "titleKo": "나의 캠프 연구소",
    "subject": "My Data",
    "concepts": [
      "sum and count",
      "adding with a dictionary",
      "days that reach the goal",
      "two goals with and",
      "the best day"
    ],
    "theme": {
      "main": "#2e1f45",
      "accent": "#ffd08a",
      "soft": "#45306a"
    },
    "words": {
      "activities": [
        "things you do",
        "활동들"
      ],
      "activity": [
        "a thing you do",
        "활동"
      ],
      "activity's": [
        "belonging to the activity",
        "활동의"
      ],
      "everything": [
        "all things",
        "모든 것"
      ],
      "kept": [
        "held on to",
        "간직했다, 기록했다"
      ],
      "tent": [
        "a cloth house for camping",
        "텐트"
      ],
      "today": [
        "this day",
        "오늘"
      ],
      "today's": [
        "of this day",
        "오늘의"
      ]
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Scores, Loops, Data",
        "goal": "딕셔너리 누적, while 조건, 평균 순서",
        "items": [
          {
            "kind": "predict",
            "from": "unit32",
            "code": "scores = {\"red\": 0}\nfor t in [\"red\", \"red\"]:\n    scores[t] += 10\nprint(scores[\"red\"])",
            "inputs": [],
            "expected": "20"
          },
          {
            "kind": "predict",
            "from": "unit34",
            "code": "fish = 40\nprint(fish < 100 and fish > 30)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "order",
            "from": "unit29",
            "prompt": "점수의 평균을 보여 주게 놓아 봐. 모두 왼쪽에 맞춰 줘.",
            "lines": [
              {
                "text": "scores = [20, 30, 25]",
                "indent": 0
              },
              {
                "text": "print(sum(scores) // len(scores))",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "25"
          }
        ],
        "coach": "시즌 마지막 단원이에요. 지금까지 배운 것을 내 기록에 써 봐요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: My Own Lab",
        "goal": "내 기록으로 어떤 질문을 풀 수 있는지 생각하기",
        "paragraphs": [
          "At camp, you do many things every day. You write code, solve math problems and read books. What if you kept a record of everything you did? Your record could become data for your very own lab.",
          "Give each activity some points. Coding is 10 points, math is 15 points, and reading is 5 points. A dictionary can hold these points. Then a list can keep your activities for each day, and Python can add up the points.",
          "Now you can ask your own questions. What is my total for today? On how many days did I reach my goal? Which day was my best day? A scientist starts with a question, and so can you."
        ],
        "predict": {
          "question": "What will you learn about in this story?",
          "choices": [
            "How to study your own camp record",
            "How to pack for camp",
            "How to build a tent"
          ],
          "answer": 0
        },
        "numberNotes": [
          null,
          {
            "number": "15",
            "note": "수학 활동 한 번의 점수"
          },
          null
        ],
        "keySentences": [
          "Your record could become data for your very own lab.",
          "A dictionary can hold these points.",
          "A scientist starts with a question, and so can you."
        ],
        "keyReasons": [
          "내가 한 일의 기록도 데이터가 될 수 있어.",
          "활동 이름이 이름표, 점수가 값이야.",
          "먼저 '내가 알고 싶은 것'을 정하는 게 연구의 시작이야."
        ],
        "coach": "활동 점수는 수업용 가상 설정이에요. 캠프에서 실제로 한 활동(수영, 피아노 등)으로 이름표와 점수를 바꿔 실험해 보게 해 주세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: My Points",
        "goal": "활동 점수의 합·평균·차이 구하기 · 숫자만 입력해 봐 (코딩 10, 수학 15, 독서 5)",
        "questions": [
          {
            "id": "q1",
            "prompt": "Today you coded 2 times, did math 1 time and read 1 time. How many points did you get?",
            "answers": [
              "40"
            ],
            "hint": "코딩 점수를 두 번 더해.",
            "wrongHints": {
              "30": "코딩을 2번 했으니 10을 두 번 더해야 해.",
              "35": "독서 5점도 함께 더해 봐."
            }
          },
          {
            "id": "q2",
            "prompt": "Your points for 5 days are 20, 35, 25, 40 and 30. What is the total?",
            "answers": [
              "150"
            ],
            "hint": "두 개씩 묶어서 더해 봐.",
            "wrongHints": {
              "140": "35 + 25 = 60, 20 + 40 + 30 = 90을 더해 봐."
            }
          },
          {
            "id": "q3",
            "prompt": "What is the average of those 5 days?",
            "answers": [
              "30"
            ],
            "hint": "합계를 5로 나눠 봐.",
            "wrongHints": {
              "150": "합계 150을 5일로 나눠야 평균이야."
            }
          },
          {
            "id": "q4",
            "prompt": "Your goal is 30 points or more. On how many of the 5 days did you reach it?",
            "answers": [
              "3"
            ],
            "hint": "30, 35, 40을 찾아 봐.",
            "wrongHints": {
              "2": "30점 '이상'이니까 딱 30점인 날도 포함해야 해."
            }
          },
          {
            "id": "q5",
            "prompt": "What is the difference between your best day, 40, and your lowest day, 20?",
            "answers": [
              "20"
            ],
            "hint": "40에서 20을 빼 봐.",
            "wrongHints": {
              "40": "최고 점수가 아니라 최고와 최저의 차이야."
            }
          }
        ],
        "coach": "4번은 '이상'에 같은 값도 들어간다는 걸 확인해요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Sum and Count",
        "goal": "합계와 날짜 수 구하기",
        "explain": "sum adds the points, and len counts the days.",
        "example": "scores = [20, 30, 25]\nprint(sum(scores), len(scores))",
        "predicts": [
          {
            "code": "scores = [20, 30, 25]\nprint(sum(scores) // len(scores))",
            "inputs": [],
            "expected": "25"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "최고 점수와 최저 점수는?",
          "code": "scores = [20, 35, 25]\nprint(max(scores), min(scores))",
          "inputs": [],
          "expected": "35 20",
          "hints": [
            "가장 큰 수와 가장 작은 수야.",
            "35와 20이야."
          ],
          "solution": "35 20"
        },
        "coach": "Unit 10과 Unit 29에서 쓴 내장 함수들을 한 번에 써요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Points from a Dictionary",
        "goal": "활동 점수 딕셔너리에서 꺼내 더하기",
        "explain": "Look up each activity's points, then add them.",
        "example": "pts = {\"code\": 10, \"math\": 15}\nprint(pts[\"code\"] + pts[\"math\"])",
        "predicts": [
          {
            "code": "pts = {\"code\": 10, \"math\": 15, \"book\": 5}\nprint(pts[\"book\"] * 3)",
            "inputs": [],
            "expected": "15"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "코딩 두 번과 독서 한 번이면?",
          "code": "pts = {\"code\": 10, \"math\": 15, \"book\": 5}\nprint(pts[\"code\"] * 2 + pts[\"book\"])",
          "inputs": [],
          "expected": "25",
          "hints": [
            "10 × 2에 5를 더해.",
            "25야."
          ],
          "solution": "25"
        },
        "coach": "Unit 30의 가격표와 같은 모양이에요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Days That Reach the Goal",
        "goal": "목표 점수 이상인 날 찾기",
        "explain": "Check each day. If the points are at least the goal, show them.",
        "example": "for s in [15, 25, 30]:\n    if s >= 20:\n        print(s)",
        "predicts": [
          {
            "code": "for s in [30, 10, 35]:\n    if s >= 30:\n        print(s)",
            "inputs": [],
            "expected": "30\n35"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "목표 30점 이상인 날만 보여 줘.",
          "code": "for s in [20, 35, 25, 30]:\n    if s >= 30:\n        print(s)",
          "inputs": [],
          "expected": "35\n30",
          "hints": [
            "30도 목표 이상이야.",
            "35와 30이 나와."
          ],
          "solution": "35\n30"
        },
        "coach": ">= 는 같은 값도 포함해요. 수학 4번과 같은 생각이에요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Two Goals",
        "goal": "and로 두 목표를 모두 이뤘는지 확인하기 · True나 False로 답해",
        "explain": "Use and when you want both goals to be reached.",
        "example": "code = 3\nmath = 2\nprint(code >= 2 and math >= 2)",
        "predicts": [
          {
            "code": "code = 3\nmath = 1\nprint(code >= 2 and math >= 2)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "둘 중 하나만 이뤄도 되면?",
          "code": "code = 3\nmath = 1\nprint(code >= 2 or math >= 2)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "or는 하나만 True여도 돼.",
            "코딩 목표는 이뤘어."
          ],
          "solution": "True"
        },
        "coach": "Unit 21의 and, or를 내 목표에 써요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "The Best Day",
        "goal": "max로 최고 점수 찾기",
        "explain": "Keep the best score with max, one day at a time.",
        "example": "best = 10\nfor s in [15, 12]:\n    best = max(best, s)\nprint(best)",
        "predicts": [
          {
            "code": "best = 0\nfor s in [20, 35, 25]:\n    best = max(best, s)\nprint(best)",
            "inputs": [],
            "expected": "35"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "최고 점수가 몇 번째 날일까? (0번부터)",
          "code": "scores = [20, 35, 25]\nprint(scores.index(max(scores)))",
          "inputs": [],
          "expected": "1",
          "hints": [
            "최고 점수는 35야.",
            "35는 1번 칸에 있어."
          ],
          "solution": "1"
        },
        "coach": "Unit 24, 27, 29에서 쓴 최고 기록 패턴이에요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Today's Points",
        "goal": "오늘 한 활동의 점수 더하기",
        "intro": "act가 바뀔 때마다 그 활동의 점수를 total에 더해.",
        "code": "pts = {\"code\": 10, \"book\": 5}\ntotal = 0\nfor act in [\"code\", \"book\", \"code\"]:\n    total += pts[act]\nprint(total)",
        "inputs": [],
        "expected": "25",
        "trace": [
          {
            "line": 1,
            "vars": {
              "pts": "{'code': 10, 'book': 5}"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "0",
              "act": "code"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "10",
              "act": "code"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "10",
              "act": "book"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "15",
              "act": "book"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "15",
              "act": "code"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "25",
              "act": "code"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 5,
            "vars": {
              "pts": "{'code': 10, 'book': 5}",
              "total": "25",
              "act": "code"
            },
            "output": "25",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "독서, 독서, 코딩이면?",
          "code": "pts = {\"code\": 10, \"book\": 5}\ntotal = 0\nfor act in [\"book\", \"book\", \"code\"]:\n    total += pts[act]\nprint(total)",
          "inputs": [],
          "expected": "20",
          "hints": [
            "5 + 5 + 10이야.",
            "20이야."
          ],
          "solution": "20"
        },
        "coach": "Unit 30 L8과 같은 모양이에요. 가격표가 점수표가 됐어요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Days to the Goal",
        "goal": "목표 점수에 닿을 때까지 며칠 걸리는지 세기",
        "intro": "날마다 점수를 total에 더하고 i를 1 늘려. total이 25 이상이 되면 멈춰.",
        "code": "pts = [10, 15, 20]\ntotal = 0\ni = 0\nwhile total < 25:\n    total += pts[i]\n    i += 1\nprint(i)",
        "inputs": [],
        "expected": "2",
        "trace": [
          {
            "line": 1,
            "vars": {
              "pts": "[10, 15, 20]"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "0",
              "i": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "0",
              "i": "0"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "10",
              "i": "0"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "10",
              "i": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 4,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "10",
              "i": "1"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 5,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "25",
              "i": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 6,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "25",
              "i": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 4,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "25",
              "i": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 7,
            "vars": {
              "pts": "[10, 15, 20]",
              "total": "25",
              "i": "2"
            },
            "output": "2",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "목표가 40이면 i는?",
          "code": "pts = [10, 15, 20]\ntotal = 0\ni = 0\nwhile total < 40:\n    total += pts[i]\n    i += 1\nprint(i)",
          "inputs": [],
          "expected": "3",
          "hints": [
            "10, 25, 45로 커져.",
            "세 번째 날에 40을 넘어."
          ],
          "solution": "3"
        },
        "coach": "Unit 18의 while 횟수 세기와 Unit 7의 리스트 번호를 합쳤어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Mission: My Lab Report",
        "goal": "덮어쓰기 버그를 고치고, 점수를 더하는 한 줄 쓰기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Only the Last One",
            "guide": "오늘 활동 네 개의 점수를 더했는데 5가 나와. 에러는 없어. 마지막 활동 점수만 남은 것 같아. 더하는 줄을 확인해 봐.",
            "code": "pts = {\"code\": 10, \"math\": 15, \"book\": 5}\ntotal = 0\nfor act in [\"code\", \"math\", \"code\", \"book\"]:\n    total = pts[act]\nprint(total)",
            "inputs": [],
            "expected": "40",
            "hints": [
              "= 는 상자의 값을 바꿔치기해. 더하려면 무엇을 써야 하지?",
              "total = 을 total += 로 고쳐."
            ],
            "solution": "pts = {\"code\": 10, \"math\": 15, \"book\": 5}\ntotal = 0\nfor act in [\"code\", \"math\", \"code\", \"book\"]:\n    total += pts[act]\nprint(total)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "My Day in Numbers",
            "guide": "오늘 한 활동 다섯 개의 총점과 코딩 횟수를 구해. 빈칸(___) 줄에 활동 점수를 total에 더하는 한 줄을 써 봐. 빈칸 줄을 먼저 쓰고 실행해 봐.",
            "code": "pts = {\"code\": 10, \"math\": 15, \"book\": 5}\nlog = [\"code\", \"book\", \"math\", \"code\", \"code\"]\ntotal = 0\ncodes = 0\nfor act in log:\n    ___\n    if act == \"code\":\n        codes += 1\nprint(total, codes)",
            "inputs": [],
            "expected": "50 3",
            "hints": [
              "활동 이름 act에 맞는 점수를 pts에서 꺼내 total에 더해.",
              "total += pts[___] 모양이야."
            ],
            "solution": "pts = {\"code\": 10, \"math\": 15, \"book\": 5}\nlog = [\"code\", \"book\", \"math\", \"code\", \"code\"]\ntotal = 0\ncodes = 0\nfor act in log:\n    total += pts[act]\n    if act == \"code\":\n        codes += 1\nprint(total, codes)"
          }
        ],
        "celebrate": "나만의 연구소 완성! 오늘 50점, 코딩은 세 번이야. 이제 pts와 log를 내 진짜 기록으로 바꿔서 나만의 질문을 풀어 봐!",
        "coach": "a는 Unit 19 미션과 같은 덮어쓰기 버그예요. 마지막으로 예훈이가 직접 '내가 알고 싶은 것'을 하나 정해 보게 해 주세요."
      }
    ]
  }
];
