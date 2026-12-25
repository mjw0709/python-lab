"""Python Lab units-more.js 검증기
사용법: python verify_units_more.py units-more.js words.js
(words.js는 https://raw.githubusercontent.com/mjw0709/python-lab/main/words.js 에서 받음)
Python 3.12 권장. 신뢰할 수 있는 교재 코드만 실행하세요. 별도의 격리 환경은 제공하지 않습니다.
기존 검사와 단계별 변수·출력·수식 상자·예측 노출 조건을 확인합니다.
수학 정답, 자유 실험, 지문 내용 및 브라우저 동작은 별도 확인하세요.
모든 검사가 통과하면
마지막 줄에 FAILURES 0 이 나옵니다.
"""
import io, json, re, sys, traceback
if len(sys.argv) != 3:
    sys.exit("사용법: python verify_units_more.py units-more.js words.js")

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

def observed_steps(code, inputs):
    """모듈 및 함수에서 다음 줄 진입 직전의 상태를 앞줄의 결과로 저장한다.
    함수를 부르는 줄은 부르는 순간과 돌아온 뒤, 두 번 기록한다."""
    import ast, contextlib, types
    tree = ast.parse(code, filename="<trace>")
    loops = {n.lineno: n for n in ast.walk(tree) if isinstance(n, ast.For)}
    out = io.StringIO()
    it = iter(inputs)
    def read_input(prompt=""):
        return next(it)
    g = {"input": read_input}
    events = []
    active = {}
    def visible(frame):
        env = dict(g)
        env.update(frame.f_locals)
        return {k: v for k, v in env.items() if k != "__builtins__"
                and v is not read_input and not k.startswith(".")
                and not isinstance(v, (types.ModuleType, types.FunctionType, type))}
    def record(frame, event, arg):
        if frame.f_code.co_filename != "<trace>":
            return None
        if event == "call":
            # 함수를 부르는 줄은 두 번 나온다: 부르는 순간(결과 전) -> 함수 안 -> 돌아와서(결과 후)
            caller = frame.f_back
            if caller in active and not (frame.f_code.co_flags & 0x20):
                step = active[caller]
                events.append({"line": step["line"], "pos": step["pos"], "optional": False,
                    "before": step["before"], "literals": step["literals"],
                    "vars": {k: str(v) for k,v in visible(caller).items()},
                    "output": "\n".join(x.rstrip() for x in
                        out.getvalue()[step["pos"]:].rstrip("\n").split("\n"))})
                step["pos"] = out.tell()
            return record
        if event != "line" and event != "return":
            return record
        if frame in active:
            step = active.pop(frame)
            step["vars"] = {k: str(v) for k,v in visible(frame).items()}
            step["output"] = "\n".join(x.rstrip() for x in
                out.getvalue()[step["pos"]:].rstrip("\n").split("\n"))
            node = loops.get(step["line"])
            if node:
                # 종료 확인은 같은 프레임의 다음 줄이 반복 본문 밖에 있을 때만 생략 가능.
                enters = (event == "line" and
                          node.body[0].lineno <= frame.f_lineno <= node.body[-1].end_lineno)
                step["optional"] = (not enters and not step["output"] and
                                    node.body[0].lineno != node.lineno)
            events.append(step)
            if event == "return" and frame.f_back in active:
                active[frame.f_back]["pos"] = out.tell()
        if event == "line":
            env = visible(frame)
            step = {"line":frame.f_lineno, "pos":out.tell(), "optional":False,
                    "before":{k:str(v) for k,v in env.items()},
                    "literals":{k:v for k,v in env.items()
                                if type(v) in (int,float,bool,str,type(None))}}
            active[frame] = step
        return record
    old = sys.gettrace()
    with contextlib.redirect_stdout(out):
        sys.settrace(record)
        try:
            exec(compile(tree,"<trace>","exec"),g)
        finally:
            sys.settrace(old)
    return events,tree

def expression_values(tree, event):
    """실제 소스에 등장한 산술·비교식과 그 숫자 대입형만 상자로 인정한다.
    상자 이름으로 들어온 문자열을 실행하지 않는다.
    """
    import ast,copy
    allowed = (ast.Expression,ast.Constant,ast.Name,ast.Load,ast.Compare,ast.BinOp,
               ast.UnaryOp,ast.UAdd,ast.USub,ast.Not,ast.Add,ast.Sub,ast.Mult,
               ast.Div,ast.FloorDiv,ast.Mod,ast.Pow,ast.Gt,ast.GtE,ast.Lt,ast.LtE,
               ast.Eq,ast.NotEq)
    class Replace(ast.NodeTransformer):
        def visit_Name(self,node):
            return ast.copy_location(ast.Constant(event["literals"][node.id]),node)
    values = {}
    for node in ast.walk(tree):
        if (not isinstance(node,(ast.BinOp,ast.Compare,ast.UnaryOp))
                or node.lineno != event["line"]):
            continue
        if any(not isinstance(n,allowed) for n in ast.walk(node)):
            continue
        try:
            literal = Replace().visit(copy.deepcopy(node))
            val = eval(compile(ast.Expression(literal),"<formula>","eval"),{"__builtins__":{}})
        except (KeyError,ArithmeticError,TypeError,ValueError):
            continue
        for form in (node,literal):
            values[ast.unparse(form)] = str(val)
    return values

def check_steps(tag, level):
    import ast
    from functools import lru_cache
    before_errors=bad
    steps = level.get("trace")
    if not isinstance(steps,list) or not steps:
        fail(f"{tag}: trace가 비어 있어요")
        return
    if len(steps)>12:
        fail(f"{tag}: trace {len(steps)}단계 (최대 12)")
    if any(not isinstance(s,dict) or type(s.get("line")) is not int or
           type(s.get("ask")) is not bool or not isinstance(s.get("output"),str)
           or not isinstance(s.get("vars"),dict)
           or not all(isinstance(v,str) for v in s["vars"].values()) for s in steps):
        fail(f"{tag}: line 정수, vars 문자열 값, output 문자열, ask 참·거짓이 필요해요")
        return
    if sum(s["ask"] for s in steps)>3:
        fail(f"{tag}: ask는 최대 3개예요")
    try:
        events,tree=observed_steps(level["code"],level.get("inputs",[]))
    except Exception as e:
        fail(f"{tag}: trace 실행 오류 {e}")
        return
    @lru_cache(None)
    def align(i,j):
        if i==len(events):
            return () if j==len(steps) else None
        if j<len(steps) and events[i]["line"]==steps[j]["line"]:
            rest=align(i+1,j+1)
            if rest is not None:
                return (i,)+rest
        if events[i]["optional"]:
            return align(i+1,j)
        return None
    indices=align(0,0)
    if indices is None:
        fail(f"{tag}: trace 줄 순서 {[s['line'] for s in steps]} / 실제 {[e['line'] for e in events]}")
        return
    prev={}
    for n,(s,index) in enumerate(zip(steps,indices),1):
        e=events[index]
        loc=f"{tag} {n}단계({s['line']}행)"
        if e["output"]!=s["output"]:
            fail(f"{loc} 출력 기록 {s['output']!r} / 실제 {e['output']!r}")
        boxes=s["vars"]
        for key,val in e["vars"].items():
            if boxes.get(key)!=val:
                fail(f"{loc} {key} 기록 {boxes.get(key)!r} / 실제 {val!r}")
        expressions=expression_values(tree,e)
        for k,v in boxes.items():
            if k in e["vars"]:
                continue
            if k.isidentifier():
                fail(f"{loc} 실제로 없는 변수 {k}")
                continue
            try:
                normalized=ast.unparse(ast.parse(k.strip(),mode="eval").body)
            except (SyntaxError,ValueError):
                normalized=None
            if not k.strip() or normalized is None:
                fail(f"{loc} 올바르지 않은 수식 상자 {k!r}")
            elif normalized in expressions:
                if expressions[normalized]!=v:
                    fail(f"{loc} 비교·계산 상자 {k} 기록 {v!r} / 실제 {expressions[normalized]!r}")
            elif prev.get(k)!=v:
                fail(f"{loc} 실제 줄과 연결되지 않는 수식 상자 {k!r}")
        if s["ask"] and not any(prev.get(k)!=v for k,v in boxes.items()):
            fail(f"{loc} ask=true지만 바뀐 상자가 없어 예측 질문이 뜨지 않아요")
        prev=boxes
    outs="\n".join(s["output"] for s in steps if s["output"])
    if outs!=level["expected"]:
        fail(f"{tag}: 단계 출력을 이은 값과 expected가 달라요")
    if before_errors==bad:
        print("OK  ",tag,"trace",len(steps),"단계")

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
            check_steps(t,L)
            c=L.get("challenge")
            if c and c.get("kind") in ("predict","write"):
                source=c["solution"] if c["kind"]=="write" else c["code"]
                chk(t+" combo challenge",source,c.get("inputs",[]),c["expected"])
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
sys.exit(int(bad != 0))
