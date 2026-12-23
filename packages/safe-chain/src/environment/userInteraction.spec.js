import { describe, it, mock, afterEach } from "node:test";
import assert from "node:assert";

mock.module("../config/settings.js", {
  namedExports: {
    getLoggingLevel: () => "normal",
    LOGGING_SILENT: "silent",
    LOGGING_VERBOSE: "verbose",
  },
});
mock.module("./fileLogger.js", {
  namedExports: { writeToLogFile: () => {} },
});

const { ui } = await import("./userInteraction.js");

describe("userInteraction", () => {
  afterEach(() => mock.restoreAll());

  it("writeNotice writes to stderr and not to stdout", () => {
    const log = mock.method(console, "log", () => {});
    const error = mock.method(console, "error", () => {});

    ui.writeNotice("hello notice");

    assert.strictEqual(log.mock.callCount(), 0);
    assert.strictEqual(error.mock.callCount(), 1);
    assert.strictEqual(error.mock.calls[0].arguments[0], "hello notice");
  });

  it("writeInformation still writes to stdout", () => {
    const log = mock.method(console, "log", () => {});
    const error = mock.method(console, "error", () => {});

    ui.writeInformation("hello info");

    assert.strictEqual(log.mock.callCount(), 1);
    assert.strictEqual(error.mock.callCount(), 0);
  });
});
