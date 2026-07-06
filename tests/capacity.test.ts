import { describe, expect, it } from "vitest";
import { allocateResource } from "../src/allocation.js";
import { calculateAvailability, hasCapacity } from "../src/capacity.js";
import { createResource } from "../src/resource.js";
import { reserveResource } from "../src/reservation.js";

describe("calculateAvailability", () => {
  const resource = createResource({
    id: "res-1",
    type: "RAM",
    name: "memory",
    capacity: { total: 100, unit: "GB" },
  });

  it("returns full availability when nothing is committed", () => {
    const availability = calculateAvailability(resource, [], []);

    expect(availability.total).toBe(100);
    expect(availability.allocated).toBe(0);
    expect(availability.reserved).toBe(0);
    expect(availability.available).toBe(100);
    expect(availability.utilization).toBe(0);
  });

  it("accounts for allocations and reservations", () => {
    const allocations = [
      allocateResource([], {
        id: "a1",
        resourceId: "res-1",
        amount: 30,
        holderId: "w1",
      }),
    ];
    const reservations = [
      reserveResource({
        id: "r1",
        resourceId: "res-1",
        amount: 20,
        holderId: "j1",
      }),
    ];

    const availability = calculateAvailability(resource, allocations, reservations);

    expect(availability.allocated).toBe(30);
    expect(availability.reserved).toBe(20);
    expect(availability.available).toBe(50);
    expect(availability.utilization).toBe(0.5);
  });

  it("never returns negative available capacity", () => {
    const allocations = [
      allocateResource([], {
        id: "a1",
        resourceId: "res-1",
        amount: 80,
        holderId: "w1",
      }),
    ];
    const reservations = [
      reserveResource({
        id: "r1",
        resourceId: "res-1",
        amount: 40,
        holderId: "j1",
      }),
    ];

    const availability = calculateAvailability(resource, allocations, reservations);
    expect(availability.available).toBe(0);
  });
});

describe("hasCapacity", () => {
  const resource = createResource({
    id: "res-1",
    type: "CPU",
    name: "cpu",
    capacity: { total: 10, unit: "cores" },
  });

  it("returns true when enough capacity exists", () => {
    expect(hasCapacity(resource, [], [], 5)).toBe(true);
  });

  it("returns false when capacity is insufficient", () => {
    const allocations = [
      allocateResource([], {
        id: "a1",
        resourceId: "res-1",
        amount: 8,
        holderId: "w1",
      }),
    ];

    expect(hasCapacity(resource, allocations, [], 5)).toBe(false);
  });
});
