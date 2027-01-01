import test from "node:test";
import assert from "node:assert/strict";
import { track } from "../js/analytics.js";

function browser(doNotTrack) {
  const sent = [];
  const navigator = { doNotTrack, sendBeacon: (url, body) => sent.push([url, JSON.parse(body)]) };
  Object.defineProperty(globalThis, "navigator", { value: navigator, configurable: true });
  globalThis.location = { pathname: "/projekte/" };
  return sent;
}

test("an event has the shape that api/main.go accepts", () => {
  const sent = browser(null);
  const before = Math.floor(Date.now() / 1000);
  track("page_view");
  const [url, body] = sent[0];
  assert.equal(url, "/api/event");
  assert.deepEqual(Object.keys(body).sort(), ["name", "ts", "type"]);
  assert.equal(body.type, "page_view");
  assert.equal(body.name, "/projekte/");
  assert.ok(body.ts >= before && body.ts <= before + 2, "ts is in seconds");
});

test("nothing is sent when the browser reports Do Not Track", () => {
  const sent = browser("1");
  track("page_view");
  assert.equal(sent.length, 0);
});
