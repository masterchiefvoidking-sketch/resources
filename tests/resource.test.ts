import { describe, expect, it } from "vitest";
import {
  RESOURCE_TYPES,
  createResource,
  defaultUnitForType,
  isResourceType,
} from "../src/resource.js";

describe("createResource", () => {
  it("creates a resource with generated id and timestamps", () => {
    const resource = createResource({
      type: "CPU",
      name: "compute-pool",
      capacity: { total: 8, unit: "cores" },
    });

    expect(resource.id).toBeTruthy();
    expect(resource.type).toBe("CPU");
    expect(resource.name).toBe("compute-pool");
    expect(resource.capacity.total).toBe(8);
    expect(resource.capacity.unit).toBe("cores");
    expect(resource.createdAt).toBeInstanceOf(Date);
    expect(resource.updatedAt).toBeInstanceOf(Date);
  });

  it("uses default unit when not specified", () => {
    const resource = createResource({
      type: "RAM",
      name: "memory",
      capacity: { total: 16_000_000_000, unit: "" },
    });

    expect(resource.capacity.unit).toBe("bytes");
  });

  it("accepts a custom id", () => {
    const resource = createResource({
      id: "custom-id",
      type: "GPU",
      name: "gpu-0",
      capacity: { total: 1, unit: "devices" },
    });

    expect(resource.id).toBe("custom-id");
  });

  it("rejects negative capacity", () => {
    expect(() =>
      createResource({
        type: "Disk",
        name: "disk",
        capacity: { total: -1, unit: "bytes" },
      }),
    ).toThrow("non-negative");
  });
});

describe("RESOURCE_TYPES", () => {
  it("includes all initial resource types", () => {
    expect(RESOURCE_TYPES).toContain("CPU");
    expect(RESOURCE_TYPES).toContain("RAM");
    expect(RESOURCE_TYPES).toContain("Token Budget");
    expect(RESOURCE_TYPES).toContain("Money");
    expect(RESOURCE_TYPES).toHaveLength(17);
  });
});

describe("isResourceType", () => {
  it("returns true for valid types", () => {
    expect(isResourceType("CPU")).toBe(true);
    expect(isResourceType("Model Instance")).toBe(true);
  });

  it("returns false for invalid types", () => {
    expect(isResourceType("INVALID")).toBe(false);
  });
});

describe("defaultUnitForType", () => {
  it("returns expected units", () => {
    expect(defaultUnitForType("CPU")).toBe("cores");
    expect(defaultUnitForType("Bandwidth")).toBe("bytes/sec");
    expect(defaultUnitForType("Money")).toBe("units");
  });
});
