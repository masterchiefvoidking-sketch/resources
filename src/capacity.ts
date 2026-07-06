import type { Allocation } from "./allocation.js";
import { totalAllocated } from "./allocation.js";
import type { Availability } from "./allocation.js";
import type { Resource } from "./resource.js";
import type { Reservation } from "./reservation.js";
import { totalReserved } from "./reservation.js";

export type { Availability };

/** Calculates remaining availability for a resource. */
export function calculateAvailability(
  resource: Resource,
  allocations: readonly Allocation[],
  reservations: readonly Reservation[],
  at: Date = new Date(),
): Availability {
  const total = resource.capacity.total;
  const allocated = totalAllocated(allocations, resource.id);
  const reserved = totalReserved(reservations, resource.id, at);
  const committed = allocated + reserved;
  const available = Math.max(0, total - committed);
  const utilization = total > 0 ? committed / total : 0;

  return {
    resourceId: resource.id,
    total,
    allocated,
    reserved,
    available,
    utilization,
  };
}

/** Returns whether a requested amount can be satisfied from available capacity. */
export function hasCapacity(
  resource: Resource,
  allocations: readonly Allocation[],
  reservations: readonly Reservation[],
  amount: number,
  at: Date = new Date(),
): boolean {
  const availability = calculateAvailability(resource, allocations, reservations, at);
  return availability.available >= amount;
}
