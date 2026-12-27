// Python Lab Unit 데이터 (Unit 1~4). 새 Unit은 units-more.js에 추가합니다.
// ===== UNIT DATA START =====
window.PL_UNITS = [
  {
    "id": "unit1",
    "number": 1,
    "title": "Chasing Sunlight with Big Numbers",
    "titleKo": "빛의 속도와 행성 거리",
    "subject": "Astronomy & Math",
    "concepts": [
      "print()",
      "=",
      "**",
      "/ //",
      "%"
    ],
    "theme": {
      "main": "#0b1a3a",
      "accent": "#ffc94a",
      "soft": "#1c3366"
    },
    "levels": [
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Chasing Sunlight",
        "goal": "영어 글을 끝까지 읽고 무슨 이야기인지 이해하면 끝!",
        "paragraphs": [
          "Light is the fastest traveler in the universe. It races through empty space at about 300,000 kilometers every single second. Even at that incredible speed, space is so vast that sunlight cannot reach Earth instantly.",
          "The distance from the Sun to Earth is approximately 150,000,000 kilometers. Because space numbers have so many zeros, astronomers often rewrite them using powers of ten. For example, 10^6 means six 10s multiplied together (10 × 10 × 10 × 10 × 10 × 10 = 1,000,000), so 150,000,000 can be written simply as 150 × 10^6.",
          "To find how long sunlight takes to reach Earth, we divide the distance by the speed of light. That gives the travel time in seconds. To make it easier to imagine, we split the total seconds into full minutes (the quotient) and leftover seconds (the remainder)."
        ],
        "predict": {
          "question": "Look at the title. What will this text be about?",
          "choices": [
            "How long sunlight takes to reach Earth",
            "Why the Sun is so hot",
            "How plants use sunlight"
          ],
          "answer": 0
        },
        "keySentences": [
          "Even at that incredible speed, space is so vast that sunlight cannot reach Earth instantly.",
          "Because space numbers have so many zeros, astronomers often rewrite them using powers of ten.",
          "To find how long sunlight takes to reach Earth, we divide the distance by the speed of light."
        ],
        "keyReasons": [
          "빛이 아주 빠르다는 이야기는 이 문장을 말하려고 꺼낸 거야. 이렇게 빨라도 바로 도착하지는 못한다는 게 이 문단의 핵심이야.",
          "뒤에 나오는 10^6 이야기는 모두 이 문장의 예시야.",
          "이 문단은 시간을 구하는 방법을 알려 줘. 나머지 문장은 그 방법을 이어서 설명해."
        ],
        "numberNotes": [
          {
            "number": "300,000",
            "note": "빛이 1초 동안 가는 거리(km)"
          },
          {
            "number": "150,000,000",
            "note": "태양에서 지구까지의 거리(km)"
          },
          null
        ],
        "coach": "vast, instantly, quotient, remainder는 뜻을 바로 알려 주지 말고 앞뒤 문장으로 추측하게 해 주세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Space Numbers",
        "goal": "읽은 내용으로 수학 문제 5개 풀기",
        "questions": [
          {
            "id": "q1",
            "prompt": "300,000 = 3 × 10^___",
            "answers": [
              "5"
            ],
            "hint": "300,000에 0이 몇 개 있는지 세어 봐."
          },
          {
            "id": "q2",
            "prompt": "150,000,000 = 150 × 10^___",
            "answers": [
              "6"
            ],
            "hint": "150 뒤에 0이 몇 개 붙어 있을까?"
          },
          {
            "id": "q3",
            "prompt": "Sunlight travels 300,000 km in 1 second. How many seconds does it take to travel 150,000,000 km?",
            "answers": [
              "500"
            ],
            "hint": "거리를 1초에 가는 거리로 나눠 봐."
          },
          {
            "id": "q4",
            "prompt": "135 seconds = ___ full minutes",
            "answers": [
              "2"
            ],
            "hint": "60초가 몇 번 들어갈까?"
          },
          {
            "id": "q5",
            "prompt": "135 seconds = 2 minutes and ___ leftover seconds",
            "answers": [
              "15"
            ],
            "hint": "2분은 120초야. 남은 건?"
          }
        ],
        "coach": "q3은 0을 지우고 1500 ÷ 3으로 생각해도 된다는 걸 스스로 찾으면 칭찬해 주세요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "print()",
        "goal": "print()가 하는 일 알기",
        "explain": "print() shows something on the screen. Words go inside quotation marks. Numbers do not need them.",
        "block": "[안녕!] 을(를) 말하기",
        "example": "print(\"Hi!\")",
        "predicts": [
          {
            "code": "print(\"Hello, Sun!\")",
            "inputs": [],
            "expected": "Hello, Sun!"
          },
          {
            "code": "print(300000)",
            "inputs": [],
            "expected": "300000"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "Light is fast! 가 화면에 나오게 코드 한 줄을 써 봐.",
          "code": "",
          "inputs": [],
          "expected": "Light is fast!",
          "hints": [
            "print( ) 안에 글자를 넣어야 해.",
            "글자는 따옴표 \" \" 안에 넣어."
          ],
          "solution": "print(\"Light is fast!\")"
        },
        "coach": "따옴표를 빼먹어 에러가 나면, 에러 마지막 줄을 같이 읽어 보세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Variables =",
        "goal": "변수 상자에 값 넣기",
        "explain": "A variable is a labeled box. The = sign puts a value into the box.",
        "block": "[변수] 를 (10) (으)로 정하기",
        "example": "speed = 300000",
        "predicts": [
          {
            "code": "light_speed = 300000\nprint(light_speed)",
            "inputs": [],
            "expected": "300000"
          },
          {
            "code": "light_speed = 300000\nprint(\"light_speed\")",
            "inputs": [],
            "expected": "light_speed"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "상자에 다른 숫자를 넣고 실행해 봐.",
          "code": "my_number = 300000\nprint(my_number)",
          "inputs": [],
          "expected": "",
          "hints": [
            "300000을 다른 숫자로 바꿔 봐.",
            "첫 번째 줄의 숫자만 바꾸면 돼."
          ],
          "solution": "my_number = 7\nprint(my_number)"
        },
        "coach": "두 번째 예측이 핵심이에요. 따옴표가 있으면 상자 이름이 글자 그대로 나온다는 걸 스스로 발견하게 해 주세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "Powers **",
        "goal": "** 거듭제곱 알기",
        "explain": "10 ** 3 means three 10s multiplied together: 10 × 10 × 10 = 1000.",
        "example": "print(10 ** 2)",
        "predicts": [
          {
            "code": "print(10 ** 3)",
            "inputs": [],
            "expected": "1000"
          },
          {
            "code": "print(2 ** 4)",
            "inputs": [],
            "expected": "16"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "? 자리에 숫자를 넣어서 1000000이 나오게 해 봐.",
          "code": "print(10 ** ?)",
          "inputs": [],
          "expected": "1000000",
          "hints": [
            "1000000에는 0이 몇 개 있을까?",
            "0이 6개니까 10을 6번 곱하면 돼."
          ],
          "solution": "print(10 ** 6)"
        },
        "coach": "2 ** 4를 2 × 4 = 8로 착각하기 쉬워요. 2를 4번 곱한다는 걸 손가락으로 세게 해 주세요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Division / and //",
        "goal": "/와 //의 차이 알기",
        "explain": "/ gives the exact answer with a decimal point. // keeps only the whole number.",
        "block": "(10) / (4)  ·  (10) / (4) 의 몫",
        "example": "print(7 // 2)",
        "predicts": [
          {
            "code": "print(10 / 4)",
            "inputs": [],
            "expected": "2.5"
          },
          {
            "code": "print(10 // 4)",
            "inputs": [],
            "expected": "2"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이 코드의 결과를 예측하고 실행해 봐.",
          "code": "print(6 / 2)",
          "inputs": [],
          "expected": "3.0",
          "hints": [
            "/는 항상 소수점이 있는 답을 줘.",
            "나누어떨어져도 .0이 붙어."
          ],
          "solution": "3.0"
        },
        "coach": "도전 문제에서 3이라고 답하는 게 정상이에요. 실행 결과 3.0을 보고 '왜 .0이 붙었지?'를 스스로 묻게 해 주세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Remainder %",
        "goal": "% 나머지 알기",
        "explain": "% gives the remainder after dividing. 135 seconds is 2 minutes with 15 seconds left over.",
        "block": "(10) / (4) 의 나머지",
        "example": "print(7 % 2)",
        "predicts": [
          {
            "code": "print(10 % 4)",
            "inputs": [],
            "expected": "2"
          },
          {
            "code": "print(135 % 60)",
            "inputs": [],
            "expected": "15"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이 코드의 결과를 예측하고 실행해 봐.",
          "code": "print(20 % 6)",
          "inputs": [],
          "expected": "2",
          "hints": [
            "20 안에 6이 몇 번 들어갈까?",
            "6 × 3 = 18이야. 20에서 18을 빼면?"
          ],
          "solution": "2"
        },
        "coach": "%를 퍼센트로 착각하면 '파이썬에서는 나머지 기호'라고만 짧게 말해 주세요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Big Space Numbers",
        "goal": "변수 + ** + print() 합치기",
        "intro": "Level 2에서 푼 3 × 10^5를 코드로 만들어 보자. **를 먼저 계산해요.",
        "code": "light_speed = 3 * 10 ** 5\nsun_to_earth = 150 * 10 ** 6\nprint(light_speed)\nprint(sun_to_earth)",
        "inputs": [],
        "expected": "300000\n150000000",
        "trace": [
          {
            "line": 1,
            "vars": {
              "light_speed": "300000"
            },
            "output": ""
          },
          {
            "line": 2,
            "vars": {
              "light_speed": "300000",
              "sun_to_earth": "150000000"
            },
            "output": ""
          },
          {
            "line": 3,
            "vars": {
              "light_speed": "300000",
              "sun_to_earth": "150000000"
            },
            "output": "300000"
          },
          {
            "line": 4,
            "vars": {
              "light_speed": "300000",
              "sun_to_earth": "150000000"
            },
            "output": "150000000"
          }
        ],
        "coach": "줄마다 상자에 들어갈 값을 먼저 말하게 한 뒤 다음 줄로 넘어가게 해 주세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Seconds to Minutes",
        "goal": "변수 + // + % 합치기",
        "intro": "Level 2에서 구한 500초를 몇 분 몇 초로 바꿔 볼까?",
        "code": "total_seconds = 500\nminutes = total_seconds // 60\nseconds = total_seconds % 60\nprint(minutes, \"minutes\", seconds, \"seconds\")",
        "inputs": [],
        "expected": "8 minutes 20 seconds",
        "trace": [
          {
            "line": 1,
            "vars": {
              "total_seconds": "500"
            },
            "output": ""
          },
          {
            "line": 2,
            "vars": {
              "total_seconds": "500",
              "minutes": "8"
            },
            "output": ""
          },
          {
            "line": 3,
            "vars": {
              "total_seconds": "500",
              "minutes": "8",
              "seconds": "20"
            },
            "output": ""
          },
          {
            "line": 4,
            "vars": {
              "total_seconds": "500",
              "minutes": "8",
              "seconds": "20"
            },
            "output": "8 minutes 20 seconds"
          }
        ],
        "coach": "햇빛이 지구까지 8분 20초 걸린다는 걸 말해 주면 아이가 신기해해요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Bug Hunt & Neptune Mission",
        "goal": "버그 1개 고치고 해왕성 미션 성공하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the bug",
            "guide": "실행하면 멈춰. 에러 메시지 마지막 줄을 읽어 봐.",
            "code": "total_seconds = 500\nminutes = total_seconds // 60\nprint(minuts)",
            "inputs": [],
            "expected": "8",
            "hints": [
              "에러 메시지 마지막 줄에 이상한 이름이 나와.",
              "3번째 줄의 이름과 2번째 줄의 변수 이름을 한 글자씩 비교해 봐."
            ],
            "solution": "total_seconds = 500\nminutes = total_seconds // 60\nprint(minutes)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Neptune step 1",
            "guide": "해왕성까지는 4,500,000,000 km예요. 4,500,000,000 = ? × 10^6. ___ 자리에 숫자를 넣어 봐.",
            "code": "neptune_distance = ___ * 10 ** 6\ntotal_seconds = neptune_distance // 300000\nprint(total_seconds)",
            "inputs": [],
            "expected": "15000",
            "hints": [
              "4,500,000,000에서 뒤의 0 여섯 개를 떼어 내 봐.",
              "4500 × 10^6 = 4,500,000,000이야."
            ],
            "solution": "neptune_distance = 4500 * 10 ** 6\ntotal_seconds = neptune_distance // 300000\nprint(total_seconds)"
          },
          {
            "id": "c",
            "kind": "blank",
            "title": "Neptune step 2",
            "guide": "15000초는 250분이에요. 몇 시간 몇 분일까? ___ 자리에 기호를 넣어 봐.",
            "code": "total_minutes = 250\nhours = total_minutes // 60\nleftover = total_minutes ___ 60\nprint(hours, \"hours\", leftover, \"minutes\")",
            "inputs": [],
            "expected": "4 hours 10 minutes",
            "hints": [
              "남은 분을 구하는 기호야.",
              "Level 7에서 배운 나머지 기호!"
            ],
            "solution": "total_minutes = 250\nhours = total_minutes // 60\nleftover = total_minutes % 60\nprint(hours, \"hours\", leftover, \"minutes\")"
          }
        ],
        "celebrate": "햇빛이 해왕성까지 4시간 10분 걸려요!",
        "coach": "a에서 에러가 나면 고쳐 주지 말고 '마지막 줄에 뭐라고 써 있어?'만 물어봐 주세요."
      }
    ]
  },
  {
    "id": "unit2",
    "number": 2,
    "title": "Numbers in Our Bodies",
    "titleKo": "우리 몸의 숫자",
    "subject": "Biology & Math",
    "concepts": [
      "input()",
      "text",
      "int()",
      "text × number",
      "variables"
    ],
    "theme": {
      "main": "#7a1e2c",
      "accent": "#ffd9c7",
      "soft": "#a8394a"
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Unit 1 Review",
        "goal": "지난 Unit에서 배운 것 3개 다시 꺼내 보기",
        "items": [
          {
            "kind": "predict",
            "from": "unit1",
            "code": "print(17 % 5)",
            "inputs": [],
            "expected": "2"
          },
          {
            "kind": "predict",
            "from": "unit1",
            "code": "x = 2 ** 3\nprint(x)",
            "inputs": [],
            "expected": "8"
          },
          {
            "kind": "order",
            "from": "unit1",
            "prompt": "125초가 몇 분 몇 초인지 출력되게 줄을 순서대로 쌓아 봐.",
            "lines": [
              {
                "text": "minutes = 125 // 60",
                "indent": 0
              },
              {
                "text": "seconds = 125 % 60",
                "indent": 0
              },
              {
                "text": "print(minutes, \"minutes\", seconds, \"seconds\")",
                "indent": 0
              }
            ],
            "inputs": [],
            "expected": "2 minutes 5 seconds"
          }
        ],
        "coach": "워밍업은 채점용이 아니라 기억을 다시 꺼내는 연습이에요. 틀려도 넘어가게 두세요. 틀린 문제는 다음 Unit 워밍업에 다시 나와요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: Your Busy Heart",
        "goal": "영어 글을 끝까지 읽고 무슨 이야기인지 이해하면 끝!",
        "paragraphs": [
          "Put your hand on your chest. Can you feel your heart beating? Your heart is a strong muscle that pumps blood all around your body. When you are resting, a child's heart beats about 80 times every minute. That may not sound like much, but your heart never takes a break. It keeps beating every hour, every day, and every year, even while you sleep!",
          "Animals grow up at different speeds. A dog becomes an adult much faster than a person does. People often say that one dog year is about 7 human years. So a 2-year-old dog is a bit like a 14-year-old person.",
          "Counting heartbeats for a whole year by hand would take forever. Luckily, a computer can do the big math for us in less than a second."
        ],
        "predict": {
          "question": "Look at the title. What will this text be about?",
          "choices": [
            "Why we need to sleep",
            "Numbers about hearts and dog years",
            "How to take care of a dog"
          ],
          "answer": 1
        },
        "keySentences": [
          "That may not sound like much, but your heart never takes a break.",
          "People often say that one dog year is about 7 human years.",
          "Luckily, a computer can do the big math for us in less than a second."
        ],
        "keyReasons": [
          "80번이라는 숫자도 중요하지만, 이 문단이 정말 말하고 싶은 건 심장이 절대 쉬지 않는다는 거야. 다음 문장도 그 이야기를 이어 가.",
          "2살 강아지가 14살 사람과 비슷하다는 문장은 이 문장의 예시야.",
          "앞 문장은 문제를 말하고, 이 문장은 해결 방법을 말해. 해결 방법이 핵심이야."
        ],
        "numberNotes": [
          {
            "number": "80",
            "note": "쉬고 있을 때 심장이 1분 동안 뛰는 횟수"
          },
          {
            "number": "7",
            "note": "개의 1년이 사람 나이로 몇 년쯤인지"
          },
          null
        ],
        "coach": "muscle, pumps, take a break는 뜻을 바로 알려 주지 말고 앞뒤 문장으로 추측하게 해 주세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Heartbeats & Dog Years",
        "goal": "읽은 내용으로 수학 문제 5개 풀기",
        "questions": [
          {
            "id": "q1",
            "prompt": "Heartbeats in 1 hour: 80 × 60 = ___",
            "answers": [
              "4800"
            ],
            "hint": "1시간은 60분이야."
          },
          {
            "id": "q2",
            "prompt": "Heartbeats in 1 day: 4,800 × 24 = ___",
            "answers": [
              "115200"
            ],
            "hint": "4,800 × 20과 4,800 × 4를 따로 구해서 더해 봐."
          },
          {
            "id": "q3",
            "prompt": "Heartbeats in 1 year: 115,200 × 365 = ___",
            "answers": [
              "42048000"
            ],
            "hint": "115,200 × 300과 115,200 × 65를 따로 구해서 더해 봐."
          },
          {
            "id": "q4",
            "prompt": "A 3-year-old dog is like a ___-year-old person.",
            "answers": [
              "21"
            ],
            "hint": "개의 1년은 사람의 7년이야."
          },
          {
            "id": "q5",
            "prompt": "A 56-year-old person is like a ___-year-old dog.",
            "answers": [
              "8"
            ],
            "hint": "이번엔 거꾸로! 7로 나눠 봐."
          }
        ],
        "coach": "q3은 손으로 하기 힘든 게 정상이에요. '이래서 컴퓨터가 필요해'라는 Level 8로 이어집니다."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "input()",
        "goal": "input()으로 질문하고 답 받기",
        "explain": "input() asks a question and waits for you to type an answer.",
        "block": "[이름이 뭐니?] 을(를) 묻고 대답 기다리기 → (대답)",
        "example": "food = input(\"Favorite food? \")",
        "predicts": [
          {
            "code": "name = input(\"What is your name? \")\nprint(\"Hello,\", name)",
            "inputs": [
              "Yehun"
            ],
            "expected": "Hello, Yehun"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "좋아하는 동물을 물어보고 \"I like ___\"처럼 출력해 봐.",
          "code": "animal = input(\"What animal do you like? \")\nprint(\"I like\", animal)",
          "inputs": [
            "dogs"
          ],
          "expected": "",
          "hints": [
            "입력값 칸에 좋아하는 동물을 써 봐.",
            "그다음 [실행]을 눌러."
          ],
          "solution": "animal = input(\"What animal do you like? \")\nprint(\"I like\", animal)"
        },
        "coach": "입력값 칸에 자기 이름을 바꿔 넣어 보게 하면 재미있어해요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "input() gives text",
        "goal": "input()이 주는 것은 글자라는 걸 알기",
        "explain": "input() always gives you text, even if you type a number. Adding two texts sticks them together.",
        "block": "(2) 과(와) (3) 를 합치기",
        "example": "print(\"ab\" + \"cd\")",
        "predicts": [
          {
            "code": "print(\"2\" + \"3\")",
            "inputs": [],
            "expected": "23"
          },
          {
            "code": "a = input(\"First number? \")\nb = input(\"Second number? \")\nprint(a + b)",
            "inputs": [
              "2",
              "3"
            ],
            "expected": "23"
          }
        ],
        "challenge": null,
        "coach": "5가 아니라 23이 나와서 놀라는 게 이 레벨의 목표예요. 이유를 설명해 주지 말고 Level 5로 넘어가게 해 주세요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "int()",
        "goal": "int()로 글자를 숫자로 바꾸기",
        "explain": "int() changes text into a whole number.",
        "example": "print(int(\"7\"))",
        "predicts": [
          {
            "code": "print(int(\"2\") + int(\"3\"))",
            "inputs": [],
            "expected": "5"
          },
          {
            "code": "a = int(input(\"First number? \"))\nb = int(input(\"Second number? \"))\nprint(a + b)",
            "inputs": [
              "2",
              "3"
            ],
            "expected": "5"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "Level 4 코드를 int()로 고쳐서 5가 나오게 해 봐.",
          "code": "a = input(\"First number? \")\nb = input(\"Second number? \")\nprint(a + b)",
          "inputs": [
            "2",
            "3"
          ],
          "expected": "5",
          "hints": [
            "input( )을 int( )로 감싸면 돼.",
            "a = int(input(\"First number? \"))처럼 괄호를 하나 더 써."
          ],
          "solution": "a = int(input(\"First number? \"))\nb = int(input(\"Second number? \"))\nprint(a + b)"
        },
        "coach": "괄호 개수가 틀려 에러가 나기 쉬워요. 여는 괄호와 닫는 괄호를 같이 세어 보게 해 주세요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "Text × Number",
        "goal": "글자 × 숫자 알기",
        "explain": "Text times a number repeats the text.",
        "example": "print(\"Hi \" * 2)",
        "predicts": [
          {
            "code": "print(\"Bump! \" * 3)",
            "inputs": [],
            "expected": "Bump! Bump! Bump!"
          },
          {
            "code": "print(\"7\" * 3)",
            "inputs": [],
            "expected": "777"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번엔 따옴표가 없어! 결과를 예측하고 실행해 봐.",
          "code": "print(7 * 3)",
          "inputs": [],
          "expected": "21",
          "hints": [
            "따옴표가 없으면 글자일까, 숫자일까?",
            "숫자 × 숫자는 곱셈이야."
          ],
          "solution": "21"
        },
        "coach": "\"7\" * 3과 7 * 3을 나란히 비교하는 게 핵심이에요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Saving Answers",
        "goal": "변수에 계산 결과 담기",
        "explain": "A variable can hold the answer to a math problem. You can use it again in the next line.",
        "block": "[beats] 를 (80 × 60) (으)로 정하기",
        "example": "total = 2 * 5",
        "predicts": [
          {
            "code": "beats_per_hour = 80 * 60\nprint(beats_per_hour)",
            "inputs": [],
            "expected": "4800"
          },
          {
            "code": "beats_per_hour = 80 * 60\nbeats_per_day = beats_per_hour * 24\nprint(beats_per_day)",
            "inputs": [],
            "expected": "115200"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "1년 동안 심장이 뛰는 횟수를 구하는 줄을 추가해 봐.",
          "code": "beats_per_hour = 80 * 60\nbeats_per_day = beats_per_hour * 24\n",
          "inputs": [],
          "expected": "42048000",
          "hints": [
            "1년은 365일이야.",
            "beats_per_year = beats_per_day * 365 를 쓰고 print로 출력해."
          ],
          "solution": "beats_per_hour = 80 * 60\nbeats_per_day = beats_per_hour * 24\nbeats_per_year = beats_per_day * 365\nprint(beats_per_year)"
        },
        "coach": "Level 2에서 손으로 구한 답과 같은지 비교하게 해 주세요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Heartbeat Counter",
        "goal": "input() + int() + 변수 계산 합치기",
        "intro": "며칠 동안 심장이 몇 번 뛰는지 컴퓨터에게 계산시켜 보자.",
        "code": "days = int(input(\"How many days? \"))\nbeats = days * 24 * 60 * 80\nprint(\"Your heart beats\", beats, \"times in\", days, \"days.\")",
        "inputs": [
          "7"
        ],
        "expected": "Your heart beats 806400 times in 7 days.",
        "trace": [
          {
            "line": 1,
            "vars": {
              "days": "7"
            },
            "output": ""
          },
          {
            "line": 2,
            "vars": {
              "days": "7",
              "beats": "806400"
            },
            "output": ""
          },
          {
            "line": 3,
            "vars": {
              "days": "7",
              "beats": "806400"
            },
            "output": "Your heart beats 806400 times in 7 days."
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "입력값에 365를 넣으면? Level 2의 1년 답과 비교해 봐.",
          "code": "days = int(input(\"How many days? \"))\nbeats = days * 24 * 60 * 80\nprint(\"Your heart beats\", beats, \"times in\", days, \"days.\")",
          "inputs": [
            "365"
          ],
          "expected": "",
          "hints": [
            "입력값 칸의 7을 365로 바꿔.",
            "결과가 42048000이면 Level 2의 답과 같아."
          ],
          "solution": "입력값 365 → Your heart beats 42048000 times in 365 days."
        },
        "coach": "365를 넣었을 때 Level 2의 답과 같으면 크게 칭찬해 주세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Dog Years",
        "goal": "input() + int() + 글자 × 숫자 합치기",
        "intro": "강아지 나이를 사람 나이로 바꾸고, 나이만큼 짖게 해 보자.",
        "code": "dog_age = int(input(\"How old is your dog? \"))\nhuman_age = dog_age * 7\nprint(\"Your dog is like a\", human_age, \"year old person.\")\nprint(\"Woof! \" * dog_age)",
        "inputs": [
          "3"
        ],
        "expected": "Your dog is like a 21 year old person.\nWoof! Woof! Woof!",
        "trace": [
          {
            "line": 1,
            "vars": {
              "dog_age": "3"
            },
            "output": ""
          },
          {
            "line": 2,
            "vars": {
              "dog_age": "3",
              "human_age": "21"
            },
            "output": ""
          },
          {
            "line": 3,
            "vars": {
              "dog_age": "3",
              "human_age": "21"
            },
            "output": "Your dog is like a 21 year old person."
          },
          {
            "line": 4,
            "vars": {
              "dog_age": "3",
              "human_age": "21"
            },
            "output": "Woof! Woof! Woof!"
          }
        ],
        "coach": "4번째 줄은 int()가 있어야 숫자만큼 반복된다는 걸 연결해 주는 줄이에요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Bug Hunt & Heart Mission",
        "goal": "이상한 버그 고치고 심장 미션 성공하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the strange bug",
            "guide": "2분이면 160이 나와야 하는데 이상한 결과가 나와. 에러는 안 나. 왜일까?",
            "code": "minutes = input(\"How many minutes? \")\nbeats = minutes * 80\nprint(beats)",
            "inputs": [
              "2"
            ],
            "expected": "160",
            "hints": [
              "Level 6에서 글자 × 숫자는 어떻게 됐지?",
              "minutes는 글자일까, 숫자일까? Level 5를 떠올려 봐."
            ],
            "solution": "minutes = int(input(\"How many minutes? \"))\nbeats = minutes * 80\nprint(beats)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Heart mission",
            "guide": "태어나서 지금까지 심장이 몇 번 뛰었을까? ___ 자리에 숫자를 넣어 봐.",
            "code": "age = int(input(\"How old are you? \"))\ndays = age * 365\nbeats = days * 24 * 60 * ___\nprint(\"Your heart has beaten about\", beats, \"times!\")",
            "inputs": [
              "8"
            ],
            "expected": "Your heart has beaten about 336384000 times!",
            "hints": [
              "1분 동안 심장이 뛰는 횟수야.",
              "Level 1 글에 나온 숫자! about ___ times every minute."
            ],
            "solution": "age = int(input(\"How old are you? \"))\ndays = age * 365\nbeats = days * 24 * 60 * 80\nprint(\"Your heart has beaten about\", beats, \"times!\")"
          }
        ],
        "celebrate": "네 심장은 벌써 3억 번 넘게 뛰었어!",
        "coach": "a는 에러 없이 결과만 이상한 버그예요. 고쳐 주지 말고 '160이 나와야 하는데 뭐가 나왔어?'만 물어봐 주세요."
      }
    ]
  },
  {
    "id": "unit3",
    "number": 3,
    "title": "Earthquake Detective",
    "titleKo": "지진 탐정",
    "subject": "Earth Science & Math",
    "concepts": [
      "> <",
      "== >=",
      "if",
      "else",
      "elif"
    ],
    "theme": {
      "main": "#3b2a1e",
      "accent": "#ff8a3d",
      "soft": "#6b4a33"
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Unit 1~2 Review",
        "goal": "지난 Unit에서 배운 것 3개 다시 꺼내 보기",
        "items": [
          {
            "kind": "predict",
            "from": "unit2",
            "code": "print(\"Ha\" * 3)",
            "inputs": [],
            "expected": "HaHaHa"
          },
          {
            "kind": "predict",
            "from": "unit2",
            "code": "print(int(\"4\") + 6)",
            "inputs": [],
            "expected": "10"
          },
          {
            "kind": "order",
            "from": "unit2",
            "prompt": "강아지 나이를 입력받아 사람 나이로 바꾸게 줄을 순서대로 쌓아 봐.",
            "lines": [
              {
                "text": "age = int(input(\"Age? \"))",
                "indent": 0
              },
              {
                "text": "dog = age * 7",
                "indent": 0
              },
              {
                "text": "print(\"Dog age:\", dog)",
                "indent": 0
              }
            ],
            "inputs": [
              "5"
            ],
            "expected": "Dog age: 35"
          }
        ],
        "coach": "워밍업은 채점용이 아니라 기억을 다시 꺼내는 연습이에요. 틀려도 넘어가게 두세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: When the Ground Shakes",
        "goal": "영어 글을 끝까지 읽고 무슨 이야기인지 이해하면 끝!",
        "paragraphs": [
          "Deep under our feet, the outside of the Earth is broken into giant pieces called plates. These plates move very slowly, only a few centimeters each year. Sometimes they get stuck and then suddenly slip. When that happens, the ground shakes. We call this an earthquake.",
          "Scientists measure the size of an earthquake with a number called its magnitude. The scale works in a surprising way. Each time the magnitude goes up by 1, the ground shakes about 10 times more, and the earthquake releases about 32 times more energy. So a magnitude 6 earthquake shakes about 100 times more than a magnitude 4 earthquake!",
          "Small earthquakes happen every day, and most people never feel them. Earthquakes of magnitude 7 or more are called major earthquakes. If you ever feel strong shaking, remember three words: drop, cover, and hold on."
        ],
        "predict": {
          "question": "Look at the title. What will this text be about?",
          "choices": [
            "How volcanoes are made",
            "What happens during a storm",
            "Earthquakes and how we measure them"
          ],
          "answer": 2
        },
        "keySentences": [
          "Sometimes they get stuck and then suddenly slip.",
          "Each time the magnitude goes up by 1, the ground shakes about 10 times more, and the earthquake releases about 32 times more energy.",
          "Earthquakes of magnitude 7 or more are called major earthquakes."
        ],
        "keyReasons": [
          "지진이 왜 일어나는지 알려 주는 문장이야. 앞 문장은 준비, 뒤 문장은 그 결과야.",
          "규모 숫자가 어떻게 커지는지 알려 주는 규칙이야. 마지막 문장은 이 규칙을 쓴 예시야.",
          "작은 지진과 큰 지진을 나누는 기준이 이 문단의 핵심이야."
        ],
        "numberNotes": [
          null,
          {
            "number": "10",
            "note": "규모가 1 올라갈 때 흔들림이 커지는 배수"
          },
          {
            "number": "7",
            "note": "큰 지진(major earthquake)이라고 부르는 규모 기준"
          }
        ],
        "coach": "plates, slip, magnitude, releases는 뜻을 바로 알려 주지 말고 앞뒤 문장으로 추측하게 해 주세요. 마지막 문장(drop, cover, and hold on)은 실제 지진 대피 요령이라 몸으로 한 번 따라 해 보면 좋아요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: The Magnitude Scale",
        "goal": "읽은 내용으로 수학 문제 5개 풀기",
        "questions": [
          {
            "id": "q1",
            "prompt": "A magnitude 5 earthquake shakes about ___ times more than a magnitude 4 earthquake.",
            "answers": [
              "10"
            ],
            "hint": "규모가 1 올라갈 때마다 몇 배였지?"
          },
          {
            "id": "q2",
            "prompt": "Magnitude 6 compared to magnitude 4: 10 × 10 = ___ times more shaking",
            "answers": [
              "100"
            ],
            "hint": "규모가 2 차이 나니까 10을 두 번 곱해."
          },
          {
            "id": "q3",
            "prompt": "Magnitude 8 compared to magnitude 3: 10^___ times more shaking",
            "answers": [
              "5"
            ],
            "hint": "8에서 3을 빼 봐."
          },
          {
            "id": "q4",
            "prompt": "10^5 = ___",
            "answers": [
              "100000"
            ],
            "hint": "1 뒤에 0이 5개."
          },
          {
            "id": "q5",
            "prompt": "Energy: magnitude 7 compared to magnitude 5: 32 × 32 = ___ times more energy",
            "answers": [
              "1024"
            ],
            "hint": "32 × 30과 32 × 2를 따로 구해서 더해 봐."
          }
        ],
        "coach": "q3은 Unit 1에서 배운 거듭제곱과 연결돼요. '차이만큼 10을 곱한다'를 스스로 찾으면 칭찬해 주세요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "Bigger or Smaller: > <",
        "goal": "> 와 < 로 크기 비교하기",
        "explain": "> asks \"Is the left side bigger?\" < asks \"Is the left side smaller?\" Python answers True (yes) or False (no).",
        "block": "(7) > (5)  ·  (3) < (8)",
        "example": "print(10 > 1)",
        "predicts": [
          {
            "code": "print(7 > 5)",
            "inputs": [],
            "expected": "True"
          },
          {
            "code": "print(3 > 8)",
            "inputs": [],
            "expected": "False"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이 코드의 결과를 예측하고 실행해 봐.",
          "code": "print(4 < 6)",
          "inputs": [],
          "expected": "True",
          "hints": [
            "< 는 왼쪽이 더 작은지 묻는 거야.",
            "4가 6보다 작아? 맞으면 True!"
          ],
          "solution": "True"
        },
        "coach": "True와 False는 첫 글자가 대문자예요. 예측 칸에 true라고 쓰면 다르게 나오니, 결과를 보고 스스로 발견하게 해 주세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "Same or Bigger: == >=",
        "goal": "== 와 >= 알기",
        "explain": "== asks \"Are they the same?\" (One = puts a value in a box. Two == ask a question.) >= asks \"Is it bigger or the same?\"",
        "block": "(5) = (5)  ·  (5) ≥ (5)",
        "example": "print(2 == 2)",
        "predicts": [
          {
            "code": "print(5 == 5)",
            "inputs": [],
            "expected": "True"
          },
          {
            "code": "print(5 >= 5)",
            "inputs": [],
            "expected": "True"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이번엔 = 가 없어! 결과를 예측하고 실행해 봐.",
          "code": "print(5 > 5)",
          "inputs": [],
          "expected": "False",
          "hints": [
            "> 는 '더 큰지'만 물어. 같은 건 안 쳐.",
            "5는 5보다 더 크지 않아. 같을 뿐이야."
          ],
          "solution": "False"
        },
        "coach": "5 >= 5는 True, 5 > 5는 False라는 차이가 Level 9의 경계값 판단으로 이어져요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "if",
        "goal": "if로 조건이 맞을 때만 실행하기",
        "explain": "if checks a question. If the answer is True, Python runs the pushed-in line below it. If it is False, Python skips that line. The pushed-in line starts with 4 spaces.",
        "block": "만약 < > (이)라면",
        "example": "if 3 > 1:\n    print(\"Yes!\")",
        "predicts": [
          {
            "code": "magnitude = 6\nif magnitude >= 5:\n    print(\"Strong shaking!\")\nprint(\"Check finished.\")",
            "inputs": [],
            "expected": "Strong shaking!\nCheck finished."
          },
          {
            "code": "magnitude = 3\nif magnitude >= 5:\n    print(\"Strong shaking!\")\nprint(\"Check finished.\")",
            "inputs": [],
            "expected": "Check finished."
          }
        ],
        "challenge": null,
        "coach": "두 번째 예측에서 'Strong shaking!'이 안 나오는 걸 보고 놀라는 게 목표예요. 마지막 줄은 들여쓰기가 없어서 항상 실행된다는 것도 같이 보게 해 주세요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "else",
        "goal": "else로 조건이 틀렸을 때 할 일 정하기",
        "explain": "else means \"otherwise.\" When the if question is False, Python runs the lines under else instead.",
        "block": "만약 < > (이)라면 / 아니면",
        "example": "if 1 > 3:\n    print(\"Yes!\")\nelse:\n    print(\"No!\")",
        "predicts": [
          {
            "code": "magnitude = 3\nif magnitude >= 5:\n    print(\"Strong shaking!\")\nelse:\n    print(\"Small earthquake.\")",
            "inputs": [],
            "expected": "Small earthquake."
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "첫 번째 줄의 숫자만 바꿔서 Strong shaking! 이 나오게 해 봐.",
          "code": "magnitude = 3\nif magnitude >= 5:\n    print(\"Strong shaking!\")\nelse:\n    print(\"Small earthquake.\")",
          "inputs": [],
          "expected": "Strong shaking!",
          "hints": [
            "magnitude >= 5 가 True가 되려면 숫자가 얼마여야 할까?",
            "5 이상인 숫자라면 뭐든 돼. 예를 들어 6!"
          ],
          "solution": "magnitude = 6\nif magnitude >= 5:\n    print(\"Strong shaking!\")\nelse:\n    print(\"Small earthquake.\")"
        },
        "coach": "도전에서 5를 넣어도 정답이에요. 5를 넣었다면 '왜 5도 될까?'를 Level 4와 연결해 물어봐 주세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "elif",
        "goal": "elif로 질문을 하나 더 하기",
        "explain": "elif means \"else, if.\" If the first question is False, Python asks the next one. Python stops at the first True answer.",
        "block": "'아니면' 안에 '만약 < > (이)라면'을 하나 더 넣은 것",
        "example": "if 1 > 3:\n    print(\"A\")\nelif 2 > 1:\n    print(\"B\")",
        "predicts": [
          {
            "code": "magnitude = 5\nif magnitude >= 7:\n    print(\"Major earthquake!\")\nelif magnitude >= 5:\n    print(\"Strong shaking!\")",
            "inputs": [],
            "expected": "Strong shaking!"
          },
          {
            "code": "magnitude = 8\nif magnitude >= 7:\n    print(\"Major earthquake!\")\nelif magnitude >= 5:\n    print(\"Strong shaking!\")",
            "inputs": [],
            "expected": "Major earthquake!"
          }
        ],
        "challenge": null,
        "coach": "두 번째 예측이 핵심이에요. 8은 5보다도 크지만 한 줄만 나온다는 것, 즉 첫 번째 True에서 멈춘다는 걸 스스로 발견하게 해 주세요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Earthquake Alarm",
        "goal": "input() + int() + if/else 합치기",
        "intro": "규모를 입력하면 경고를 보여 주는 지진 알람을 만들어 보자.",
        "code": "magnitude = int(input(\"Magnitude? \"))\nif magnitude >= 5:\n    print(\"Warning! Drop, cover, and hold on.\")\nelse:\n    print(\"Small quake. Stay calm.\")",
        "inputs": [
          "6"
        ],
        "expected": "Warning! Drop, cover, and hold on.",
        "trace": [
          {
            "line": 1,
            "vars": {
              "magnitude": "6"
            },
            "output": ""
          },
          {
            "line": 2,
            "vars": {
              "magnitude": "6",
              "6 >= 5": "True"
            },
            "output": ""
          },
          {
            "line": 3,
            "vars": {
              "magnitude": "6",
              "6 >= 5": "True"
            },
            "output": "Warning! Drop, cover, and hold on."
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "입력값을 4로 바꾸면 어떻게 될까? 실행해 봐.",
          "code": "magnitude = int(input(\"Magnitude? \"))\nif magnitude >= 5:\n    print(\"Warning! Drop, cover, and hold on.\")\nelse:\n    print(\"Small quake. Stay calm.\")",
          "inputs": [
            "4"
          ],
          "expected": "",
          "hints": [
            "입력값 칸의 6을 4로 바꿔.",
            "4 >= 5는 False니까 else 아래 줄이 실행돼."
          ],
          "solution": "입력값 4 → Small quake. Stay calm."
        },
        "coach": "변수 상자에 '6 >= 5: True'처럼 질문의 답이 나와요. 이 줄에서 True인지 False인지 먼저 말하게 해 주세요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Earthquake Sorter",
        "goal": "input() + if/elif/else + >= 합치기",
        "intro": "규모에 따라 지진을 세 종류로 나눠 보자.",
        "code": "magnitude = int(input(\"Magnitude? \"))\nif magnitude >= 7:\n    print(\"Major earthquake!\")\nelif magnitude >= 5:\n    print(\"Strong shaking!\")\nelse:\n    print(\"Small earthquake.\")",
        "inputs": [
          "6"
        ],
        "expected": "Strong shaking!",
        "trace": [
          {
            "line": 1,
            "vars": {
              "magnitude": "6"
            },
            "output": ""
          },
          {
            "line": 2,
            "vars": {
              "magnitude": "6",
              "6 >= 7": "False"
            },
            "output": ""
          },
          {
            "line": 4,
            "vars": {
              "magnitude": "6",
              "6 >= 7": "False",
              "6 >= 5": "True"
            },
            "output": ""
          },
          {
            "line": 5,
            "vars": {
              "magnitude": "6",
              "6 >= 7": "False",
              "6 >= 5": "True"
            },
            "output": "Strong shaking!"
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "입력값에 7, 5, 4를 하나씩 넣어 봐. 경계에 있는 숫자는 어디로 갈까?",
          "code": "magnitude = int(input(\"Magnitude? \"))\nif magnitude >= 7:\n    print(\"Major earthquake!\")\nelif magnitude >= 5:\n    print(\"Strong shaking!\")\nelse:\n    print(\"Small earthquake.\")",
          "inputs": [
            "7"
          ],
          "expected": "",
          "hints": [
            "7 >= 7은 True일까?",
            "Level 4에서 5 >= 5가 True였던 걸 떠올려 봐."
          ],
          "solution": "7 → Major earthquake! / 5 → Strong shaking! / 4 → Small earthquake."
        },
        "coach": "한 줄씩 실행할 때 3번째 줄을 건너뛰고 4번째 줄로 가는 걸 보여 주는 게 핵심이에요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Bug Hunt & Quake Mission",
        "goal": "버그 1개 고치고 지진 비교 미션 성공하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the bug",
            "guide": "실행하면 멈춰. 에러 메시지 마지막 줄을 읽어 봐.",
            "code": "magnitude = 5\nif magnitude = 5:\n    print(\"Exactly 5!\")",
            "inputs": [],
            "expected": "Exactly 5!",
            "hints": [
              "2번째 줄은 '같은지 묻는' 줄이야.",
              "Level 4를 떠올려 봐. 같은지 물을 때는 = 를 몇 개 쓰지?"
            ],
            "solution": "magnitude = 5\nif magnitude == 5:\n    print(\"Exactly 5!\")"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Which quake is bigger?",
            "guide": "규모 7과 규모 5 중 어느 쪽이 더 클까? ___ 자리에 비교 기호를 넣어서 A가 몇 배 더 흔들리는지 알아내 봐.",
            "code": "a = 7\nb = 5\nif a ___ b:\n    print(\"Quake A shakes\", 10 ** (a - b), \"times more!\")\nelse:\n    print(\"Quake B is bigger or the same.\")",
            "inputs": [],
            "expected": "Quake A shakes 100 times more!",
            "hints": [
              "A가 B보다 큰지 묻는 기호야.",
              "Level 3에서 배운 '더 큰지' 묻는 기호!"
            ],
            "solution": "a = 7\nb = 5\nif a > b:\n    print(\"Quake A shakes\", 10 ** (a - b), \"times more!\")\nelse:\n    print(\"Quake B is bigger or the same.\")"
          }
        ],
        "celebrate": "지진 탐정 성공! 규모 7은 규모 5보다 100배 더 흔들려요!",
        "coach": "b는 >= 를 넣어도 같은 결과가 나와서 정답이에요. Unit 1의 ** 가 다시 쓰인다는 걸 짚어 주세요."
      }
    ]
  },
  {
    "id": "unit4",
    "number": 4,
    "title": "Gauss and the Magic of Patterns",
    "titleKo": "가우스와 수의 규칙",
    "subject": "Number Patterns & Math",
    "concepts": [
      "for",
      "loop variable i",
      "range(start, stop)",
      "range(start, stop, step)",
      "math with i"
    ],
    "theme": {
      "main": "#1f3a32",
      "accent": "#f4e285",
      "soft": "#2e5547"
    },
    "levels": [
      {
        "n": 0,
        "type": "warmup",
        "title": "Warm-up: Unit 1~3 Review",
        "goal": "지난 Unit에서 배운 것 3개 다시 꺼내 보기",
        "items": [
          {
            "kind": "predict",
            "from": "unit3",
            "code": "print(9 >= 9)",
            "inputs": [],
            "expected": "True"
          },
          {
            "kind": "predict",
            "from": "unit3",
            "code": "n = 7\nif n % 2 == 0:\n    print(\"even\")\nelse:\n    print(\"odd\")",
            "inputs": [],
            "expected": "odd"
          },
          {
            "kind": "order",
            "from": "unit3",
            "prompt": "Warning! 이 나오게 줄을 순서대로 쌓고, 안으로 들어가야 하는 줄은 들여쓰기 해 봐.",
            "lines": [
              {
                "text": "magnitude = 6",
                "indent": 0
              },
              {
                "text": "if magnitude >= 5:",
                "indent": 0
              },
              {
                "text": "print(\"Warning!\")",
                "indent": 1
              },
              {
                "text": "else:",
                "indent": 0
              },
              {
                "text": "print(\"Calm\")",
                "indent": 1
              }
            ],
            "inputs": [],
            "expected": "Warning!"
          }
        ],
        "coach": "줄 순서 맞추기에서 들여쓰기를 빼먹으면 에러가 나요. 엔트리에서 블록을 '만약' 블록 안에 끼워 넣는 것과 같다고 연결해 주세요."
      },
      {
        "n": 1,
        "type": "reading",
        "title": "Read: The Boy Who Added Fast",
        "goal": "영어 글을 끝까지 읽고 무슨 이야기인지 이해하면 끝!",
        "paragraphs": [
          "There is a famous story about a boy named Carl Friedrich Gauss. More than 200 years ago, his teacher in Germany asked the class to add up all the numbers from 1 to 100. Most children started adding slowly, one number at a time. But young Gauss found the answer in just a few minutes!",
          "Gauss noticed a pattern. If you pair the first number with the last number, 1 + 100, you get 101. The second number and the second-to-last number, 2 + 99, also make 101. Every pair adds up to the same number! There are 50 pairs, so the total is 50 × 101.",
          "Patterns like this are everywhere in math. Numbers you get by counting by 7s, like 7, 14, and 21, are called multiples of 7. A number that divides another number with no remainder is called a factor. For example, 3 is a factor of 12, because 12 ÷ 3 = 4 with nothing left over. Computers are great at finding patterns because they can repeat the same step again and again without getting tired."
        ],
        "predict": {
          "question": "Look at the title. What will this text be about?",
          "choices": [
            "How to run a race faster",
            "A smart way to add many numbers",
            "How to make friends at school"
          ],
          "answer": 1
        },
        "numberNotes": [
          {
            "number": "100",
            "note": "1부터 더해야 하는 마지막 숫자"
          },
          {
            "number": "101",
            "note": "짝 하나를 더하면 나오는 수(모든 짝이 같음)"
          },
          null
        ],
        "keySentences": [
          "But young Gauss found the answer in just a few minutes!",
          "Every pair adds up to the same number!",
          "Patterns like this are everywhere in math."
        ],
        "keyReasons": [
          "앞 문장들은 상황을 설명하고, 이 문장이 이야기에서 가장 놀라운 사건이야.",
          "1 + 100, 2 + 99는 예시이고, 이 문장이 가우스가 찾은 규칙이야.",
          "배수와 약수는 '규칙이 어디에나 있다'는 이 문장의 예시야."
        ],
        "coach": "실제로 있었던 일인지는 확실하지 않고 '유명한 이야기'로 전해진다는 점도 같이 말해 주면 좋아요. pair, pattern, factor는 뜻을 바로 알려 주지 말고 예시로 추측하게 해 주세요."
      },
      {
        "n": 2,
        "type": "math",
        "title": "Think: Gauss's Pairs",
        "goal": "읽은 내용으로 수학 문제 5개 풀기",
        "questions": [
          {
            "id": "q1",
            "prompt": "1 + 10 = 2 + 9 = 3 + 8 = ___",
            "answers": [
              "11"
            ],
            "hint": "하나만 계산해 봐. 나머지도 같을 거야."
          },
          {
            "id": "q2",
            "prompt": "How many pairs can you make with the numbers from 1 to 10?",
            "answers": [
              "5"
            ],
            "hint": "숫자 10개를 2개씩 묶으면?"
          },
          {
            "id": "q3",
            "prompt": "1 + 2 + 3 + ... + 10 = 5 × 11 = ___",
            "answers": [
              "55"
            ],
            "hint": "짝의 개수 × 짝 하나의 합."
          },
          {
            "id": "q4",
            "prompt": "For 1 to 100, each pair adds up to ___.",
            "answers": [
              "101"
            ],
            "hint": "글 두 번째 문단을 다시 봐.",
            "wrongHints": {
              "50": "50은 쌍의 개수야. 이 문제는 한 쌍을 더하면 얼마인지 물어봐. 1 + 100은?",
              "100": "100은 마지막 수야. 짝을 지은 두 수를 더해 봐. 1 + 100은?"
            }
          },
          {
            "id": "q5",
            "prompt": "1 + 2 + 3 + ... + 100 = 50 × 101 = ___",
            "answers": [
              "5050"
            ],
            "hint": "50 × 100과 50 × 1을 따로 구해서 더해 봐."
          }
        ],
        "coach": "q3에서 직접 1부터 10까지 더해서 55가 나오는지 확인해 보게 하면, 가우스 방법이 맞다는 걸 스스로 믿게 돼요."
      },
      {
        "n": 3,
        "type": "concept",
        "title": "for: Repeat!",
        "goal": "for로 같은 일을 여러 번 반복하기",
        "explain": "for repeats the pushed-in lines. for i in range(3): means \"do this 3 times.\"",
        "block": "(3) 번 반복하기",
        "example": "for i in range(2):\n    print(\"Hi!\")",
        "predicts": [
          {
            "code": "for i in range(3):\n    print(\"Hello!\")",
            "inputs": [],
            "expected": "Hello!\nHello!\nHello!"
          },
          {
            "code": "for i in range(2):\n    print(\"Tick\")\nprint(\"Done\")",
            "inputs": [],
            "expected": "Tick\nTick\nDone"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "Gauss! 가 5번 나오게 숫자 하나만 바꿔 봐.",
          "code": "for i in range(3):\n    print(\"Gauss!\")",
          "inputs": [],
          "expected": "Gauss!\nGauss!\nGauss!\nGauss!\nGauss!",
          "hints": [
            "range( ) 안의 숫자가 반복 횟수야.",
            "3을 5로 바꿔 봐."
          ],
          "solution": "for i in range(5):\n    print(\"Gauss!\")"
        },
        "coach": "두 번째 예측에서 Done이 한 번만 나오는 이유(들여쓰기 없음)를 Unit 3의 if와 연결해 주세요."
      },
      {
        "n": 4,
        "type": "concept",
        "title": "The Loop Variable i",
        "goal": "반복할 때마다 i가 바뀌는 걸 보기",
        "explain": "Each time the loop repeats, i changes. range(4) gives i the values 0, 1, 2, 3. It starts at 0!",
        "block": "반복할 때마다 [i] 에 (1) 만큼 더하기 (파이썬은 이걸 자동으로 해 줘)",
        "example": "for i in range(2):\n    print(i)",
        "predicts": [
          {
            "code": "for i in range(4):\n    print(i)",
            "inputs": [],
            "expected": "0\n1\n2\n3"
          }
        ],
        "challenge": {
          "kind": "predict",
          "prompt": "이 코드의 결과를 예측하고 실행해 봐. 마지막 숫자를 조심해!",
          "code": "for i in range(5):\n    print(i)",
          "inputs": [],
          "expected": "0\n1\n2\n3\n4",
          "hints": [
            "0부터 시작해.",
            "range(5)는 숫자 5개를 줘. 0부터 세면 마지막은?"
          ],
          "solution": "0\n1\n2\n3\n4"
        },
        "coach": "1부터 4까지라고 예측하는 게 정상이에요. 0부터 시작한다는 걸 실행 결과로 발견하는 게 이 레벨의 목표예요."
      },
      {
        "n": 5,
        "type": "concept",
        "title": "range(start, stop)",
        "goal": "range로 시작 숫자와 멈출 숫자 정하기",
        "explain": "range(1, 6) starts at 1 and stops before 6. So you get 1, 2, 3, 4, 5. The stop number is never included.",
        "example": "for i in range(1, 3):\n    print(i)",
        "predicts": [
          {
            "code": "for i in range(1, 6):\n    print(i)",
            "inputs": [],
            "expected": "1\n2\n3\n4\n5"
          },
          {
            "code": "for i in range(3, 6):\n    print(i)",
            "inputs": [],
            "expected": "3\n4\n5"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "5, 6, 7, 8 이 나오게 range 안의 숫자를 바꿔 봐.",
          "code": "for i in range(1, 6):\n    print(i)",
          "inputs": [],
          "expected": "5\n6\n7\n8",
          "hints": [
            "시작 숫자는 5야.",
            "멈출 숫자는 포함되지 않아. 8까지 나오려면 9에서 멈춰야 해."
          ],
          "solution": "for i in range(5, 9):\n    print(i)"
        },
        "coach": "'멈출 숫자는 안 나온다'가 Level 10 버그의 열쇠예요. 여기서 확실히 짚어 주세요."
      },
      {
        "n": 6,
        "type": "concept",
        "title": "range(start, stop, step)",
        "goal": "range로 몇 칸씩 건너뛸지 정하기",
        "explain": "range(2, 11, 2) starts at 2, jumps by 2, and stops before 11. So you get 2, 4, 6, 8, 10.",
        "block": "반복할 때마다 [i] 에 (2) 만큼 더하기",
        "example": "for i in range(1, 6, 2):\n    print(i)",
        "predicts": [
          {
            "code": "for i in range(2, 11, 2):\n    print(i)",
            "inputs": [],
            "expected": "2\n4\n6\n8\n10"
          },
          {
            "code": "for i in range(7, 36, 7):\n    print(i)",
            "inputs": [],
            "expected": "7\n14\n21\n28\n35"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "5의 배수를 5부터 50까지 출력해 봐.",
          "code": "for i in range(7, 36, 7):\n    print(i)",
          "inputs": [],
          "expected": "5\n10\n15\n20\n25\n30\n35\n40\n45\n50",
          "hints": [
            "5부터 시작해서 5씩 건너뛰어.",
            "50까지 나오려면 멈출 숫자는 50보다 커야 해. 예: range(5, 51, 5)"
          ],
          "solution": "for i in range(5, 51, 5):\n    print(i)"
        },
        "coach": "두 번째 예측이 Level 1 글에 나온 7의 배수예요. 글과 코드가 이어진다는 걸 짚어 주세요."
      },
      {
        "n": 7,
        "type": "concept",
        "title": "Math with i",
        "goal": "반복할 때마다 i로 계산하기",
        "explain": "You can use i in a math problem inside the loop. Each time, Python uses the new value of i.",
        "example": "for i in range(1, 3):\n    print(i * 2)",
        "predicts": [
          {
            "code": "for i in range(1, 4):\n    print(i * 10)",
            "inputs": [],
            "expected": "10\n20\n30"
          },
          {
            "code": "for i in range(1, 4):\n    print(i, \"x 3 =\", i * 3)",
            "inputs": [],
            "expected": "1 x 3 = 3\n2 x 3 = 6\n3 x 3 = 9"
          }
        ],
        "challenge": {
          "kind": "write",
          "prompt": "7단을 1부터 5까지 출력해 봐. (1 x 7 = 7 ... 5 x 7 = 35)",
          "code": "for i in range(1, 4):\n    print(i, \"x 3 =\", i * 3)",
          "inputs": [],
          "expected": "1 x 7 = 7\n2 x 7 = 14\n3 x 7 = 21\n4 x 7 = 28\n5 x 7 = 35",
          "hints": [
            "3이 들어간 곳을 모두 7로 바꿔.",
            "5까지 나오려면 range(1, 6)이어야 해."
          ],
          "solution": "for i in range(1, 6):\n    print(i, \"x 7 =\", i * 7)"
        },
        "coach": "도전에서 range를 안 바꿔 3까지만 나오면, 결과를 보고 스스로 Level 5를 떠올리게 해 주세요."
      },
      {
        "n": 8,
        "type": "combo",
        "title": "Gauss's Pairs in Code",
        "goal": "for + range(start, stop) + i로 계산 합치기",
        "intro": "Level 2에서 1부터 10까지 짝지은 걸 코드로 보여 주자.",
        "code": "for i in range(1, 6):\n    print(i, \"+\", 11 - i, \"=\", 11)",
        "inputs": [],
        "expected": "1 + 10 = 11\n2 + 9 = 11\n3 + 8 = 11\n4 + 7 = 11\n5 + 6 = 11",
        "trace": [
          {
            "line": 1,
            "vars": {
              "i": "1"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "i": "1",
              "11 - i": "10"
            },
            "output": "1 + 10 = 11",
            "ask": true
          },
          {
            "line": 1,
            "vars": {
              "i": "2"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 2,
            "vars": {
              "i": "2",
              "11 - i": "9"
            },
            "output": "2 + 9 = 11",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "3",
              "11 - i": "8"
            },
            "output": "3 + 8 = 11",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "4",
              "11 - i": "7"
            },
            "output": "4 + 7 = 11",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "5"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "5",
              "11 - i": "6"
            },
            "output": "5 + 6 = 11",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "1부터 100까지 짝을 보고 싶다면? range(1, 6)을 range(1, 51)로, 11을 모두 101로 바꿔 봐.",
          "code": "for i in range(1, 6):\n    print(i, \"+\", 11 - i, \"=\", 11)",
          "inputs": [],
          "expected": "",
          "hints": [
            "짝이 50개니까 range(1, 51)이야.",
            "11이 두 군데 있어. 둘 다 101로 바꿔."
          ],
          "solution": "for i in range(1, 51):\n    print(i, \"+\", 101 - i, \"=\", 101)"
        },
        "coach": "한 줄씩 실행하면 1번 줄과 2번 줄을 계속 오가요. 예측은 처음 세 단계만 묻고, 규칙을 알았으면 [끝까지 보기]로 넘어가도 돼요."
      },
      {
        "n": 9,
        "type": "combo",
        "title": "Factor Finder",
        "goal": "for + if + % 합치기",
        "intro": "4를 나머지 없이 나누는 숫자(약수)를 컴퓨터에게 찾게 해 보자. Unit 1의 %와 Unit 3의 if가 다시 나와!",
        "code": "for i in range(1, 5):\n    if 4 % i == 0:\n        print(i)",
        "inputs": [],
        "expected": "1\n2\n4",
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
              "4 % i": "0",
              "4 % i == 0": "True"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 3,
            "vars": {
              "i": "1",
              "4 % i": "0",
              "4 % i == 0": "True"
            },
            "output": "1",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "2"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "2",
              "4 % i": "0",
              "4 % i == 0": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "i": "2",
              "4 % i": "0",
              "4 % i == 0": "True"
            },
            "output": "2",
            "ask": false
          },
          {
            "line": 1,
            "vars": {
              "i": "3"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "3",
              "4 % i": "1",
              "4 % i == 0": "False"
            },
            "output": "",
            "ask": true
          },
          {
            "line": 1,
            "vars": {
              "i": "4"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 2,
            "vars": {
              "i": "4",
              "4 % i": "0",
              "4 % i == 0": "True"
            },
            "output": "",
            "ask": false
          },
          {
            "line": 3,
            "vars": {
              "i": "4",
              "4 % i": "0",
              "4 % i == 0": "True"
            },
            "output": "4",
            "ask": false
          }
        ],
        "challenge": {
          "kind": "free",
          "prompt": "12의 약수도 찾아 봐. 4를 12로, 5를 13으로 바꿔 봐.",
          "code": "for i in range(1, 5):\n    if 4 % i == 0:\n        print(i)",
          "inputs": [],
          "expected": "",
          "hints": [
            "1부터 12까지 확인해야 하니까 range(1, 13).",
            "Level 1 글에 3이 12의 약수라고 나왔지? 3이 나오는지 확인해 봐."
          ],
          "solution": "for i in range(1, 13):\n    if 12 % i == 0:\n        print(i)"
        },
        "coach": "'4 % i == 0'이 False인 3에서는 print 줄로 가지 않고 바로 1번 줄로 돌아가는 걸 보여 주세요. 예측은 i가 1일 때와 3일 때만 물어요."
      },
      {
        "n": 10,
        "type": "mission",
        "title": "Bug Hunt & Gauss Mission",
        "goal": "범위 버그 고치고 가우스 미션 성공하기",
        "parts": [
          {
            "id": "a",
            "kind": "bug",
            "title": "Fix the range bug",
            "guide": "1부터 10까지 나와야 하는데 이상해. 에러는 안 나. 마지막 숫자를 확인해 봐.",
            "code": "for i in range(1, 10):\n    print(i)",
            "inputs": [],
            "expected": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10",
            "hints": [
              "마지막에 나온 숫자가 몇이야?",
              "Level 5를 떠올려 봐. 멈출 숫자는 포함되지 않아."
            ],
            "solution": "for i in range(1, 11):\n    print(i)"
          },
          {
            "id": "b",
            "kind": "blank",
            "title": "Add 1 to 100 like Gauss",
            "guide": "가우스처럼 1부터 100까지 더해 보자. ___ 자리에 짝 하나의 합을 넣어 봐.",
            "code": "n = 100\npairs = n // 2\ntotal = pairs * ___\nprint(\"1 + 2 + ... + 100 =\", total)",
            "inputs": [],
            "expected": "1 + 2 + ... + 100 = 5050",
            "hints": [
              "1 + 100은 얼마였지?",
              "Level 2 q4의 답이야."
            ],
            "solution": "n = 100\npairs = n // 2\ntotal = pairs * 101\nprint(\"1 + 2 + ... + 100 =\", total)"
          }
        ],
        "celebrate": "가우스처럼 1부터 100까지 더하기 성공! 답은 5050!",
        "coach": "b는 101 대신 (n + 1)을 넣어도 정답이에요. 그렇게 썼다면 n을 10으로 바꿔서 55가 나오는지 같이 확인해 보세요."
      }
    ]
  }
];
// ===== UNIT DATA END =====
