/** Consumption quota applied to a holder or resource. */
export interface Quota {
  readonly resourceId: string;
  readonly limit: number;
  readonly period?: "second" | "minute" | "hour" | "day" | "month";
  readonly holderId?: string;
}

/** Snapshot of remaining capacity for a resource. */
export interface Availability {
  readonly resourceId: string;
  readonly total: number;
  readonly allocated: number;
  readonly reserved: number;
  readonly available: number;
  readonly utilization: number;
}

/** Active commitment of capacity to a holder. */
export interface Allocation {
  readonly id: string;
  readonly resourceId: string;
  readonly amount: number;
  readonly holderId: string;
  readonly status: "active" | "released";
  readonly createdAt: Date;
  readonly releasedAt?: Date;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/** Input for allocating capacity from a resource. */
export interface AllocateResourceInput {
  readonly resourceId: string;
  readonly amount: number;
  readonly holderId: string;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly id?: string;
}

function generateId(): string {
  return crypto.randomUUID();
}

function sumActiveAllocations(
  allocations: readonly Allocation[],
  resourceId: string,
): number {
  return allocations
    .filter((a) => a.resourceId === resourceId && a.status === "active")
    .reduce((sum, a) => sum + a.amount, 0);
}

/** Allocates capacity from a resource to a holder. */
export function allocateResource(
  _allocations: readonly Allocation[],
  input: AllocateResourceInput,
): Allocation {
  if (input.amount <= 0) {
    throw new Error("Allocation amount must be positive");
  }

  if (!input.holderId.trim()) {
    throw new Error("Allocation holderId is required");
  }

  return {
    id: input.id ?? generateId(),
    resourceId: input.resourceId,
    amount: input.amount,
    holderId: input.holderId,
    status: "active",
    createdAt: new Date(),
    metadata: input.metadata,
  };
}

/** Releases an active allocation, returning the updated allocation record. */
export function releaseResource(
  allocations: readonly Allocation[],
  allocationId: string,
): Allocation {
  const allocation = allocations.find((a) => a.id === allocationId);

  if (!allocation) {
    throw new Error(`Allocation not found: ${allocationId}`);
  }

  if (allocation.status === "released") {
    throw new Error(`Allocation already released: ${allocationId}`);
  }

  return {
    ...allocation,
    status: "released",
    releasedAt: new Date(),
  };
}

/** Returns total active allocation for a resource. */
export function totalAllocated(
  allocations: readonly Allocation[],
  resourceId: string,
): number {
  return sumActiveAllocations(allocations, resourceId);
}

export { sumActiveAllocations };
