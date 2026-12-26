"""Python Lab units-more.js 검증기
사용법: python verify_units_more.py units-more.js words.js
(words.js는 https://raw.githubusercontent.com/mjw0709/python-lab/main/words.js 에서 받음)
모든 예측·도전·미션 코드의 출력값, trace 줄 순서, 지문의 중심 문장·숫자를 검사하고
마지막 줄에 FAILURES 0 이 나와야 통과입니다.
"""
import io, json, re, sys, traceback

src = open(sys.argv[1], encoding="utf-8").read()
m = re.search(r"window\.PL_UNITS_MORE\s*=\s*(\[.*\])\s*;\s*$", src, re.S)
if not m:
    sys.exit("FAIL: 'window.PL_UNITS_MORE = [ ... ];' 모양을 찾지 못했어요")
units = json.loads(m.group(1))  # 반드시 엄격한 JSON이어야 함

def run(code, inputs=()):
    it = iter(inputs); out = io.StringIO(); g = {"input": lambda p="": next(it)}
    old = sys.stdout; sys.stdout = out; err = None
    try:
        exec(compile(code, "<c>", "exec"), g)
    except Exception as e:
        err = traceback.format_exception_only(type(e), e)[-1].strip()
    finally:
        sys.stdout = old
    text = "\n".join(l.rstrip() for l in out.getvalue().rstrip("\n").split("\n"))
    return text, err, g

def lines_of(code, inputs):
    seen = []
    def tr(f, e, a):
        if f.f_code.co_filename != "<c>":
            return tr
        if e == "line":
            seen.append(f.f_lineno)
        elif (e == "return" and f.f_back is not None and f.f_back.f_code.co_filename == "<c>"
              and f.f_code.co_name != "<module>" and not (f.f_code.co_flags & 0x20)):
            # 함수가 끝나면 부른 줄로 돌아와 결과를 받는 단계를 한 번 더 센다
            seen.append(f.f_back.f_lineno)
        return tr
    it = iter(inputs); old = sys.stdout; sys.stdout = io.StringIO()
    sys.settrace(tr)
    try:
        exec(compile(code, "<c>", "exec"), {"input": lambda p="": next(it)})
    finally:
        sys.settrace(None); sys.stdout = old
    return seen

bad = 0
def fail(msg):
    global bad
    bad += 1
    print("FAIL", msg)

def chk(tag, code, inputs, expected):
    got, err, _ = run(code, inputs)
    if err or got != expected:
        fail(f"{tag}: 기대 {expected!r} / 실제 {got!r} {err or ''}")
    else:
        print("OK  ", tag)

def same_trace(py, tr, bodies=None):
    # 파이썬은 반복문이 끝날 때 for 줄을 한 번 더 확인함.
    # 그 종료 확인(다음 줄이 반복 본문 밖인 for 줄)은 몇 개든 trace에서 빼도 됨. 기본 검사기와 같은 규칙.
    bodies = bodies or {}
    def skippable(i):
        rng = bodies.get(py[i])
        if not rng:
            return False
        return i == len(py) - 1 or not (rng[0] <= py[i + 1] <= rng[1])
    from functools import lru_cache
    @lru_cache(None)
    def ok(i, j):
        if i == len(py):
            return j == len(tr)
        if j < len(tr) and py[i] == tr[j] and ok(i + 1, j + 1):
            return True
        return skippable(i) and ok(i + 1, j)
    return ok(0, 0)

split = lambda p: re.split(r"(?<=[.!?])\s+", p.strip())
num = re.compile(r"\d+(?:,\d{3})*(?:\.\d+)?(?:\^\d+)?")
ids = set()
for U in units:
    uid = U.get("id")
    if uid in ids:
        fail(f"{uid}: 같은 id가 두 번 있어요")
    ids.add(uid)
    ns = [L["n"] for L in U["levels"]]
    if ns != list(range(0, 11)) and ns != list(range(1, 11)):
        fail(f"{uid}: 레벨 번호가 0~10 또는 1~10 순서가 아니에요: {ns}")
    for L in U["levels"]:
        t = f"{uid} L{L['n']}"
        ty = L["type"]
        if ty == "warmup":
            if len(L["items"]) != 3:
                fail(f"{t}: 워밍업 문제는 3개여야 해요")
            for k, it in enumerate(L["items"]):
                code = it["code"] if it["kind"] == "predict" else "\n".join("    " * l["indent"] + l["text"] for l in it["lines"])
                chk(f"{t} item{k+1}", code, it.get("inputs", []), it["expected"])
        elif ty == "reading":
            if len(L["paragraphs"]) != 3:
                fail(f"{t}: 문단은 3개여야 해요")
            for k, p in enumerate(L["paragraphs"]):
                if L["keySentences"][k] not in split(p):
                    fail(f"{t} P{k+1}: keySentences가 지문 문장과 글자 하나까지 같지 않아요")
                nn = L["numberNotes"][k]
                if nn is not None and nn["number"] not in num.findall(p):
                    fail(f"{t} P{k+1}: numberNotes의 숫자 {nn['number']!r}가 지문에 그 모양대로 없어요")
            if not (0 <= L["predict"]["answer"] < len(L["predict"]["choices"]) == 3):
                fail(f"{t}: predict 보기는 3개, answer는 0~2여야 해요")
            print("OK  ", t, "reading")
        elif ty == "math":
            if len(L["questions"]) != 5:
                fail(f"{t}: 수학 문제는 5개여야 해요")
            print("    ", t, "math 정답:", [q["answers"] for q in L["questions"]], "← 직접 계산해서 맞는지 확인하세요")
        elif ty == "concept":
            for k, p in enumerate(L["predicts"]):
                chk(f"{t} p{k+1}", p["code"], p.get("inputs", []), p["expected"])
            c = L.get("challenge")
            if c and c["kind"] == "write":
                chk(f"{t} challenge(solution)", c["solution"], c.get("inputs", []), c["expected"])
            if c and c["kind"] == "predict":
                chk(f"{t} challenge", c["code"], c.get("inputs", []), c["expected"])
        elif ty == "combo":
            chk(f"{t} combo", L["code"], L.get("inputs", []), L["expected"])
            tr = [s["line"] for s in L["trace"]]
            py = lines_of(L["code"], L.get("inputs", []))
            import ast as _ast
            fl = {n.lineno: (n.body[0].lineno, n.body[-1].end_lineno)
                  for n in _ast.walk(_ast.parse(L["code"])) if isinstance(n, _ast.For)}
            if not same_trace(py, tr, fl):
                fail(f"{t}: trace 줄 순서 {tr} 가 실제 실행 순서 {py} 와 달라요")
            if len(tr) > 12:
                fail(f"{t}: trace는 12단계 이하여야 해요 ({len(tr)}단계)")
            asks = sum(1 for s in L["trace"] if s.get("ask", True))
            if asks > 3:
                fail(f"{t}: ask: true는 3개 이하여야 해요 ({asks}개)")
            _, _, g = run(L["code"], L.get("inputs", []))
            for k2, v in L["trace"][-1]["vars"].items():
                if k2.isidentifier() and str(g.get(k2)) != v:
                    fail(f"{t}: 마지막 trace의 {k2}={v!r} 가 실제 값 {g.get(k2)!r} 와 달라요")
            outs = "\n".join(s["output"] for s in L["trace"] if s["output"])
            if outs != L["expected"]:
                fail(f"{t}: trace의 output을 이으면 expected와 같아야 해요")
        elif ty == "mission":
            for P in L["parts"]:
                chk(f"{t} part {P['id']}(solution)", P["solution"], P.get("inputs", []), P["expected"])
                got, err, _ = run(P["code"], P.get("inputs", []))
                if P["kind"] == "bug" and err is None and got == P["expected"]:
                    fail(f"{t} part {P['id']}: 버그 코드가 이미 정답을 내요")
        else:
            fail(f"{t}: 모르는 type {ty!r}")

# ---------- 단어장 검사: 영어 글에 나온 단어마다 뜻이 있어야 함 ----------
import re
def candidates(w):
    w = w.lower().replace('’', "'")
    w = re.sub(r"'s$", "", w)
    out = [w]
    def dbl(stem):
        return [stem[:-1]] if len(stem) > 2 and stem[-1] == stem[-2] else []
    if w.endswith('ies'): out.append(w[:-3] + 'y')
    if w.endswith('es'): out.append(w[:-2])
    if w.endswith('s'): out.append(w[:-1])
    if w.endswith('ied'): out.append(w[:-3] + 'y')
    if w.endswith('ed'): out += [w[:-2], w[:-1]] + dbl(w[:-2])
    if w.endswith('ing'): out += [w[:-3], w[:-3] + 'e'] + dbl(w[:-3])
    if w.endswith('est'): out += [w[:-3], w[:-2]] + dbl(w[:-3])
    if w.endswith('ier'): out.append(w[:-3] + 'y')
    if w.endswith('iest'): out.append(w[:-4] + 'y')
    if w.endswith('er'): out += [w[:-2], w[:-1]] + dbl(w[:-2])
    if w.endswith('ly'): out.append(w[:-2])
    return out
def lookup(w, D):
    for c in candidates(w):
        if c in D: return c
    return None

base, skip = {}, set()
if len(sys.argv) > 2:
    wsrc = open(sys.argv[2], encoding="utf-8").read()
    base = {k.lower(): v for k, v in json.loads(re.search(r"window\.PL_WORDS\s*=\s*(\{.*?\})\s*;", wsrc, re.S).group(1)).items()}
    skip = set(json.loads(re.search(r"window\.PL_SKIP_WORDS\s*=\s*(\[.*?\])\s*;", wsrc, re.S).group(1)))
else:
    print("경고: words.js 없이 검사해요. 새 Unit의 words 칸이 모든 단어를 담고 있어야 통과해요.")
D = dict(base)
for U in units:
    for k, v in (U.get("words") or {}).items():
        if not (isinstance(v, list) and len(v) == 2 and all(isinstance(x, str) and x.strip() for x in v)):
            fail(f"{U.get('id')} words[{k!r}]: [\"쉬운 영어 설명\", \"한글 뜻\"] 모양이어야 해요")
        D.setdefault(k.lower(), v)
def eng_texts(U):
    for L in U["levels"]:
        yield L.get("title")
        for p in L.get("paragraphs", []): yield p
        pr = L.get("predict") or {}
        yield pr.get("question")
        for c in pr.get("choices", []): yield c
        for q in L.get("questions", []): yield q.get("prompt")
        yield L.get("explain")
        for P in L.get("parts", []): yield P.get("title")
for U in units:
    missing = set()
    for t in eng_texts(U):
        if not t or re.search(r"[가-힣]", t): continue
        for w in re.findall(r"[A-Za-z]+(?:'[a-z]+)?", t):
            if w.lower() in skip or lookup(w, D) or any(c in skip for c in candidates(w)): continue
            missing.add(w.lower())
    if missing:
        fail(f"{U.get('id')}: 단어장에 뜻이 없는 단어 {len(missing)}개 → words 칸에 추가하세요: {sorted(missing)}")
    else:
        print("OK  ", U.get("id"), "단어장")

print("FAILURES", bad)
