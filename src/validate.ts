import type { Allocation } from "./allocation.js";
import type { Quota } from "./allocation.js";
import type { Resource } from "./resource.js";
import type { Reservation } from "./reservation.js";
import { hasCapacity } from "./capacity.js";

/** Result of validating a proposed allocation or reservation. */
export interface ValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
}

/** Input for validating a capacity request against a resource. */
export interface ValidateAllocationInput {
  readonly resourceId: string;
  readonly amount: number;
  readonly holderId: string;
  readonly quotas?: readonly Quota[];
}

function validatePositiveAmount(amount: number): string | undefined {
  if (amount <= 0) {
    return "Amount must be positive";
  }

  return undefined;
}

function validateHolder(holderId: string): string | undefined {
  if (!holderId.trim()) {
    return "holderId is required";
  }

  return undefined;
}

function validateQuotas(
  input: ValidateAllocationInput,
  quotas: readonly Quota[],
): string[] {
  const errors: string[] = [];

  for (const quota of quotas) {
    if (quota.resourceId !== input.resourceId) {
      continue;
    }

    if (quota.holderId && quota.holderId !== input.holderId) {
      continue;
    }

    if (input.amount > quota.limit) {
      errors.push(
        `Amount ${input.amount} exceeds quota limit ${quota.limit}` +
          (quota.period ? ` per ${quota.period}` : ""),
      );
    }
  }

  return errors;
}

/** Validates whether a capacity request can be satisfied. */
export function validateAllocation(
  resource: Resource,
  allocations: readonly Allocation[],
  reservations: readonly Reservation[],
  input: ValidateAllocationInput,
  at: Date = new Date(),
): ValidationResult {
  const errors: string[] = [];

  if (input.resourceId !== resource.id) {
    errors.push(`Resource mismatch: expected ${resource.id}, got ${input.resourceId}`);
  }

  const amountError = validatePositiveAmount(input.amount);
  if (amountError) {
    errors.push(amountError);
  }

  const holderError = validateHolder(input.holderId);
  if (holderError) {
    errors.push(holderError);
  }

  const limits = resource.capacity.limits;
  if (limits?.min !== undefined && input.amount < limits.min) {
    errors.push(`Amount ${input.amount} is below minimum ${limits.min}`);
  }

  if (limits?.max !== undefined && input.amount > limits.max) {
    errors.push(`Amount ${input.amount} exceeds maximum ${limits.max}`);
  }

  if (
    errors.length === 0 &&
    !hasCapacity(resource, allocations, reservations, input.amount, at)
  ) {
    errors.push(
      `Insufficient capacity: requested ${input.amount}, not enough available`,
    );
  }

  if (input.quotas && input.quotas.length > 0) {
    errors.push(...validateQuotas(input, input.quotas));
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
