import type { Allocation } from "./allocation.js";

/** Measured consumption of a resource over a time period. */
export interface Usage {
  readonly resourceId: string;
  readonly amount: number;
  readonly periodStart: Date;
  readonly periodEnd: Date;
  readonly measuredAt: Date;
  readonly holderId?: string;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/** Input for recording a usage measurement. */
export interface MeasureUsageInput {
  readonly resourceId: string;
  readonly amount: number;
  readonly periodStart: Date;
  readonly periodEnd: Date;
  readonly holderId?: string;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/** Records a usage measurement for a resource. */
export function measureUsage(input: MeasureUsageInput): Usage {
  if (input.amount < 0) {
    throw new Error("Usage amount must be non-negative");
  }

  if (input.periodEnd < input.periodStart) {
    throw new Error("Usage periodEnd must be on or after periodStart");
  }

  return {
    resourceId: input.resourceId,
    amount: input.amount,
    periodStart: input.periodStart,
    periodEnd: input.periodEnd,
    measuredAt: new Date(),
    holderId: input.holderId,
    metadata: input.metadata,
  };
}

/** Aggregates usage records for a resource within an optional time window. */
export function aggregateUsage(
  usages: readonly Usage[],
  resourceId: string,
  window?: { start: Date; end: Date },
): number {
  return usages
    .filter((u) => {
      if (u.resourceId !== resourceId) {
        return false;
      }

      if (!window) {
        return true;
      }

      return u.periodStart >= window.start && u.periodEnd <= window.end;
    })
    .reduce((sum, u) => sum + u.amount, 0);
}

/** Derives usage from active allocations as a capacity commitment snapshot. */
export function usageFromAllocations(
  allocations: readonly Allocation[],
  resourceId: string,
): number {
  return allocations
    .filter((a) => a.resourceId === resourceId && a.status === "active")
    .reduce((sum, a) => sum + a.amount, 0);
}
