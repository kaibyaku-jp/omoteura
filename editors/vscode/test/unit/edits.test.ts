import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { hasUnsavedEdits } from "../../webview/edits.ts";

describe("hasUnsavedEdits", () => {
  it("is true once the user has changed the drawing since it was loaded", () => {
    assert.equal(hasUnsavedEdits({ clean: "a", userActed: true }, "b"), true);
  });

  it("is false when the drawing is as it was loaded", () => {
    assert.equal(hasUnsavedEdits({ clean: "a", userActed: true }, "a"), false);
  });

  it("is false for changes Excalidraw made by itself, before the user did anything", () => {
    assert.equal(hasUnsavedEdits({ clean: "a", userActed: false }, "b"), false);
  });

  it("is false before the first load", () => {
    assert.equal(hasUnsavedEdits({ clean: undefined, userActed: true }, "b"), false);
  });
});
