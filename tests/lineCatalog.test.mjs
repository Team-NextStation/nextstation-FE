import assert from "node:assert/strict";
import test from "node:test";
import { createLineCatalog } from "../src/api/lineCatalog.ts";

const line1 = { id: 1, code: "LINE_1", badgeLabel: "1" };
const newLine = { id: 20, code: "NEW_LINE", badgeLabel: null };

test("shares startup requests and indexes routes by code and ID", async () => {
  let calls = 0;
  const catalog = createLineCatalog(async () => {
    calls++;
    return [line1];
  });

  await Promise.all([catalog.load(), catalog.load()]);
  await catalog.ensure("LINE_1");
  await catalog.ensure(1);

  assert.equal(calls, 1);
  assert.equal(catalog.getSnapshot().get("LINE_1"), line1);
  assert.equal(catalog.getSnapshot().get(1), line1);
});

test("refreshes once for concurrent unknown codes and keeps null artwork", async () => {
  let calls = 0;
  const catalog = createLineCatalog(async () => (++calls === 1 ? [line1] : [line1, newLine]));

  await catalog.load();
  await Promise.all([catalog.ensure("NEW_LINE"), catalog.ensure("ABSENT")]);
  await catalog.ensure("ABSENT");

  assert.equal(calls, 2);
  assert.equal(catalog.getSnapshot().get("NEW_LINE"), newLine);
  assert.equal(catalog.getSnapshot().get("ABSENT"), undefined);
});

test("allows a failed startup request to be retried", async () => {
  let calls = 0;
  const catalog = createLineCatalog(async () => {
    if (++calls === 1) throw new Error("offline");
    return [line1];
  });

  await assert.rejects(catalog.load(), /offline/);
  await catalog.ensure("LINE_1");
  assert.equal(catalog.getSnapshot().get("LINE_1"), line1);
});
