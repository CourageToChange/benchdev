import assert from "node:assert/strict";
import test from "node:test";

import { holdScreenAwake } from "../src/benchmark-browser.js";
import { createResourceRegistry } from "../src/runner.js";

function setup(request) {
  const registry = createResourceRegistry();
  return {
    registry,
    hold: () => holdScreenAwake({ registerDisposable: registry.register }, { request }),
  };
}

test("the screen stays awake for the run and is released with it", async () => {
  const calls = [];
  const { registry, hold } = setup(async (type) => {
    calls.push(type);
    return { release: async () => calls.push("released") };
  });

  await hold();
  assert.deepEqual(calls, ["screen"]);
  await registry.teardown();
  assert.deepEqual(calls, ["screen", "released"]);
});

test("a lock granted after a cancel is released at once", async () => {
  let released = false;
  let grant;
  const { registry, hold } = setup(() => new Promise((resolve) => { grant = resolve; }));
  const pending = hold();
  await registry.teardown();
  grant({ release: async () => { released = true; } });
  await pending;
  assert.equal(released, true);
});

test("a missing or refused wake lock never stops the run", async () => {
  await holdScreenAwake({}, undefined);
  await setup(async () => { throw new Error("battery saver"); }).hold();
});
