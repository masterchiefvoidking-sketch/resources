/** Pre-commitment of capacity held until fulfilled, expired, or cancelled. */
export interface Reservation {
  readonly id: string;
  readonly resourceId: string;
  readonly amount: number;
  readonly holderId: string;
  readonly status: "pending" | "fulfilled" | "expired" | "cancelled";
  readonly createdAt: Date;
  readonly expiresAt?: Date;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/** Input for reserving capacity on a resource. */
export interface ReserveResourceInput {
  readonly resourceId: string;
  readonly amount: number;
  readonly holderId: string;
  readonly expiresAt?: Date;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly id?: string;
}

function generateId(): string {
  return crypto.randomUUID();
}

function isReservationActive(reservation: Reservation, at: Date): boolean {
  if (reservation.status !== "pending") {
    return false;
  }

  if (reservation.expiresAt && reservation.expiresAt <= at) {
    return false;
  }

  return true;
}

/** Reserves capacity on a resource for a holder. */
export function reserveResource(input: ReserveResourceInput): Reservation {
  if (input.amount <= 0) {
    throw new Error("Reservation amount must be positive");
  }

  if (!input.holderId.trim()) {
    throw new Error("Reservation holderId is required");
  }

  if (input.expiresAt && input.expiresAt <= new Date()) {
    throw new Error("Reservation expiresAt must be in the future");
  }

  return {
    id: input.id ?? generateId(),
    resourceId: input.resourceId,
    amount: input.amount,
    holderId: input.holderId,
    status: "pending",
    createdAt: new Date(),
    expiresAt: input.expiresAt,
    metadata: input.metadata,
  };
}

/** Marks a reservation as fulfilled after allocation. */
export function fulfillReservation(reservation: Reservation): Reservation {
  if (reservation.status !== "pending") {
    throw new Error(`Cannot fulfill reservation in status: ${reservation.status}`);
  }

  return { ...reservation, status: "fulfilled" };
}

/** Marks a reservation as cancelled. */
export function cancelReservation(reservation: Reservation): Reservation {
  if (reservation.status !== "pending") {
    throw new Error(`Cannot cancel reservation in status: ${reservation.status}`);
  }

  return { ...reservation, status: "cancelled" };
}

/** Returns total pending reservation amount for a resource at a point in time. */
export function totalReserved(
  reservations: readonly Reservation[],
  resourceId: string,
  at: Date = new Date(),
): number {
  return reservations
    .filter((r) => r.resourceId === resourceId && isReservationActive(r, at))
    .reduce((sum, r) => sum + r.amount, 0);
}

export { isReservationActive };
