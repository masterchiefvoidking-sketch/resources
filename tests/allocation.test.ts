import { describe, expect, it } from "vitest";
import {
  allocateResource,
  releaseResource,
  totalAllocated,
} from "../src/allocation.js";
import { createResource } from "../src/resource.js";

describe("allocateResource", () => {
  const resource = createResource({
    id: "res-1",
    type: "CPU",
    name: "cpu",
    capacity: { total: 8, unit: "cores" },
  });

  it("creates an active allocation", () => {
    const allocation = allocateResource([], {
      resourceId: resource.id,
      amount: 2,
      holderId: "worker-1",
    });

    expect(allocation.status).toBe("active");
    expect(allocation.amount).toBe(2);
    expect(allocation.holderId).toBe("worker-1");
    expect(allocation.resourceId).toBe("res-1");
  });

  it("rejects non-positive amounts", () => {
    expect(() =>
      allocateResource([], {
        resourceId: resource.id,
        amount: 0,
        holderId: "worker-1",
      }),
    ).toThrow("positive");
  });

  it("rejects empty holderId", () => {
    expect(() =>
      allocateResource([], {
        resourceId: resource.id,
        amount: 1,
        holderId: "  ",
      }),
    ).toThrow("holderId");
  });
});

describe("releaseResource", () => {
  it("marks an allocation as released", () => {
    const allocation = allocateResource([], {
      id: "alloc-1",
      resourceId: "res-1",
      amount: 2,
      holderId: "worker-1",
    });

    const released = releaseResource([allocation], "alloc-1");

    expect(released.status).toBe("released");
    expect(released.releasedAt).toBeInstanceOf(Date);
  });

  it("throws when allocation not found", () => {
    expect(() => releaseResource([], "missing")).toThrow("not found");
  });

  it("throws when already released", () => {
    const allocation = allocateResource([], {
      id: "alloc-1",
      resourceId: "res-1",
      amount: 2,
      holderId: "worker-1",
    });
    const released = releaseResource([allocation], "alloc-1");

    expect(() => releaseResource([released], "alloc-1")).toThrow("already released");
  });
});

describe("totalAllocated", () => {
  it("sums only active allocations for a resource", () => {
    const a1 = allocateResource([], {
      id: "a1",
      resourceId: "res-1",
      amount: 2,
      holderId: "w1",
    });
    const a2 = allocateResource([], {
      id: "a2",
      resourceId: "res-1",
      amount: 3,
      holderId: "w2",
    });
    const a3 = allocateResource([], {
      id: "a3",
      resourceId: "res-2",
      amount: 10,
      holderId: "w3",
    });
    const released = releaseResource([a1], "a1");

    const allocations = [released, a2, a3];
    expect(totalAllocated(allocations, "res-1")).toBe(3);
  });
});
