// Python Lab 기록 저장소
// POST /api/log : 예훈이 노트북이 현재 진행 상태 전체를 보냄 (기기마다 최신 1개만 보관)
// GET  /api/log : 엄마 리포트가 읽음. X-Read-Key 헤더가 맞아야만 보여 줌
// DELETE /api/log?device=... : 키가 맞을 때 그 기기 기록 삭제 (테스트 정리용)
import { getStore } from "@netlify/blobs";

const KEY_HASH = "af0abe94032aab9193003760fa52745361d4199f8c88f7fd59d73ebba2b2ecdd";
const MAX_BYTES = 800 * 1024;
const DEVICE_RE = /^[a-z0-9]{8,32}$/;

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export async function handle(req, store) {
  if (req.method === "POST") {
    const text = await req.text();
    if (text.length > MAX_BYTES) return json({ ok: false, error: "too large" }, 413);
    let body;
    try { body = JSON.parse(text); } catch { return json({ ok: false, error: "bad json" }, 400); }
    if (!body || !DEVICE_RE.test(String(body.device || ""))) return json({ ok: false, error: "bad device" }, 400);
    if (typeof body.store !== "object" || body.store === null) return json({ ok: false, error: "bad store" }, 400);
    const rec = {
      device: body.device,
      label: String(body.label || "").slice(0, 80),
      sentAt: Number(body.sentAt) || null,
      receivedAt: Date.now(),
      store: body.store,
      retry: Array.isArray(body.retry) ? body.retry : [],
      log: Array.isArray(body.log) ? body.log : [],
      activity: body.activity && typeof body.activity === "object" ? body.activity : {},
    };
    await store.setJSON("dev/" + body.device, rec);
    return json({ ok: true, receivedAt: rec.receivedAt });
  }

  const key = req.headers.get("x-read-key") || "";
  if (!key || (await sha256(key)) !== KEY_HASH) return json({ ok: false, error: "forbidden" }, 403);

  if (req.method === "GET") {
    const { blobs } = await store.list({ prefix: "dev/" });
    const devices = [];
    for (const b of blobs) {
      const rec = await store.get(b.key, { type: "json" });
      if (rec) devices.push(rec);
    }
    return json({ ok: true, devices });
  }
  if (req.method === "DELETE") {
    const device = new URL(req.url).searchParams.get("device") || "";
    if (!DEVICE_RE.test(device)) return json({ ok: false, error: "bad device" }, 400);
    await store.delete("dev/" + device);
    return json({ ok: true });
  }
  return json({ ok: false, error: "method" }, 405);
}

export default async (req) => handle(req, getStore({ name: "python-lab", consistency: "strong" }));

export const config = { path: "/api/log" };
