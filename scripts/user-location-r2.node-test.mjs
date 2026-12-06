import test from "node:test";
import assert from "node:assert/strict";
import { detectByIP, getUserLocation, setUserLocation } from "../src/lib/userLocation.ts";

const values = new Map();
globalThis.window = new EventTarget();
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
  getItem: k => values.get(k) ?? null,
  setItem: (k, v) => values.set(k, String(v)),
  removeItem: k => values.delete(k),
}});
const response = (city = "Curitiba") => new Response(JSON.stringify({success: true,city}), {status: 200});

test("Hero, banner e funil concorrentes executam somente uma cascata IP", async () => {
  values.clear();
  let calls = 0, release;
  globalThis.fetch = async () => { calls++; return await new Promise(r => { release = r; }); };
  const a = detectByIP(), b = detectByIP(), c = detectByIP();
  assert.equal(a, b);
  assert.equal(b, c);
  release(response());
  const result = await a;
  assert.deepEqual(await Promise.all([a,b,c]), [result,result,result]);
  assert.equal(calls, 1);
  assert.equal(getUserLocation().city, "Curitiba");
});

test("Falha transitória permite nova tentativa e a cascata mantém fallback", async () => {
  values.clear();
  let calls = 0;
  globalThis.fetch = async () => { calls++; throw new Error("offline sintético"); };
  assert.equal(await detectByIP(), null);
  assert.equal(calls, 3);
  globalThis.fetch = async () => { calls++; return response("São José dos Pinhais"); };
  assert.equal((await detectByIP()).city, "São José dos Pinhais");
  assert.equal(calls, 4);
});

test("A resposta IP atrasada não substitui edição explícita do usuário", async () => {
  values.clear();
  let release;
  globalThis.fetch = async () => await new Promise(r => { release = r; });
  const pending = detectByIP();
  const explicit = setUserLocation({ city: "Pinhais", neighborhood: "Centro", source: "manual" });
  release(response("Curitiba"));
  assert.deepEqual(await pending, explicit);
  assert.deepEqual(getUserLocation(), explicit);
});

test("SSR não inicia requisição de localização", async () => {
  const saved = globalThis.window;
  delete globalThis.window;
  let calls = 0;
  globalThis.fetch = async () => { calls++; return response(); };
  assert.equal(await detectByIP(), null);
  assert.equal(calls, 0);
  globalThis.window = saved;
});
