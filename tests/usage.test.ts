import { describe, expect, it } from "vitest";
import { allocateResource } from "../src/allocation.js";
import {
  aggregateUsage,
  measureUsage,
  usageFromAllocations,
} from "../src/usage.js";

describe("measureUsage", () => {
  it("records a usage measurement", () => {
    const start = new Date("2026-01-01T00:00:00Z");
    const end = new Date("2026-01-01T01:00:00Z");

    const usage = measureUsage({
      resourceId: "res-1",
      amount: 42,
      periodStart: start,
      periodEnd: end,
      holderId: "worker-1",
    });

    expect(usage.resourceId).toBe("res-1");
    expect(usage.amount).toBe(42);
    expect(usage.periodStart).toEqual(start);
    expect(usage.periodEnd).toEqual(end);
    expect(usage.measuredAt).toBeInstanceOf(Date);
    expect(usage.holderId).toBe("worker-1");
  });

  it("rejects negative amounts", () => {
    const now = new Date();
    expect(() =>
      measureUsage({
        resourceId: "res-1",
        amount: -1,
        periodStart: now,
        periodEnd: now,
      }),
    ).toThrow("non-negative");
  });

  it("rejects invalid periods", () => {
    const start = new Date("2026-01-02T00:00:00Z");
    const end = new Date("2026-01-01T00:00:00Z");

    expect(() =>
      measureUsage({
        resourceId: "res-1",
        amount: 1,
        periodStart: start,
        periodEnd: end,
      }),
    ).toThrow("periodEnd");
  });
});

describe("aggregateUsage", () => {
  const usages = [
    measureUsage({
      resourceId: "res-1",
      amount: 10,
      periodStart: new Date("2026-01-01T00:00:00Z"),
      periodEnd: new Date("2026-01-01T01:00:00Z"),
    }),
    measureUsage({
      resourceId: "res-1",
      amount: 20,
      periodStart: new Date("2026-01-02T00:00:00Z"),
      periodEnd: new Date("2026-01-02T01:00:00Z"),
    }),
    measureUsage({
      resourceId: "res-2",
      amount: 100,
      periodStart: new Date("2026-01-01T00:00:00Z"),
      periodEnd: new Date("2026-01-01T01:00:00Z"),
    }),
  ];

  it("aggregates all usage for a resource", () => {
    expect(aggregateUsage(usages, "res-1")).toBe(30);
  });

  it("filters by time window", () => {
    const window = {
      start: new Date("2026-01-01T00:00:00Z"),
      end: new Date("2026-01-01T01:00:00Z"),
    };

    expect(aggregateUsage(usages, "res-1", window)).toBe(10);
  });
});

describe("usageFromAllocations", () => {
  it("sums active allocation amounts", () => {
    const allocations = [
      allocateResource([], {
        id: "a1",
        resourceId: "res-1",
        amount: 5,
        holderId: "w1",
      }),
      allocateResource([], {
        id: "a2",
        resourceId: "res-1",
        amount: 3,
        holderId: "w2",
      }),
      allocateResource([], {
        id: "a3",
        resourceId: "res-2",
        amount: 100,
        holderId: "w3",
      }),
    ];

    expect(usageFromAllocations(allocations, "res-1")).toBe(8);
  });
});
