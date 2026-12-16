import { fromPartial } from "@total-typescript/shoehorn";
import { afterEach, expect, it, vi } from "vitest";

const events = vi.hoisted<string[]>(() => []);

vi.mock("v8", () => ({
  getHeapCodeStatistics: () => events.push("stats"),
}));

vi.mock("@codspeed/core", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@codspeed/core")>()),
  setupCore: vi.fn(),
  teardownCore: vi.fn(),
  optimizeFunction: vi.fn(),
  InstrumentHooks: {
    isInstrumented: () => true,
    startBenchmark: () => events.push("start"),
    stopBenchmark: () => events.push("stop"),
    setExecutedBenchmark: vi.fn(),
  },
}));

afterEach(() => {
  events.length = 0;
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetModules();
});

it.each([
  { mode: "simulation", gc: true, setup: ["gc", "stats"] },
  { mode: "instrumentation", gc: true, setup: ["gc", "stats"] },
  { mode: "simulation", gc: false, setup: [] },
  { mode: "memory", gc: true, setup: ["gc"] },
])(
  "keeps setup outside $mode measurements (gc: $gc)",
  async ({ mode, gc, setup }) => {
    vi.stubEnv("CODSPEED_ENV", "true");
    vi.stubEnv("CODSPEED_RUNNER_MODE", mode);
    vi.stubGlobal("gc", gc ? () => events.push("gc") : undefined);
    const { default: provider } = await import("../v5/provider");

    const fnOpts = {
      beforeEach: async () => {
        await Promise.resolve();
        events.push("before");
      },
      afterEach: () => {
        events.push("after");
      },
    };
    const sync = () => {
      events.push("sync");
    };
    const asyncFn = async () => {
      await Promise.resolve();
      events.push("async");
    };
    await provider.run(
      fromPartial({
        test: { file: { filepath: __filename }, fullTestName: "suite" },
        registrations: [
          { name: "sync", fn: sync, fnOpts },
          { name: "async", fn: asyncFn, fnOpts },
        ],
      }),
    );

    const measured = (name: string) => [
      "before",
      ...setup,
      "start",
      name,
      "stop",
      "after",
    ];
    expect(events).toEqual([
      // The provider probes a non-async function for a returned promise.
      "before",
      "sync",
      "after",
      ...measured("sync"),
      ...measured("async"),
    ]);
  },
);
