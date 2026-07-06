import { describe, expect, it } from "vitest";
import {
  cancelReservation,
  fulfillReservation,
  reserveResource,
  totalReserved,
} from "../src/reservation.js";

describe("reserveResource", () => {
  it("creates a pending reservation", () => {
    const reservation = reserveResource({
      resourceId: "res-1",
      amount: 4,
      holderId: "job-1",
    });

    expect(reservation.status).toBe("pending");
    expect(reservation.amount).toBe(4);
    expect(reservation.holderId).toBe("job-1");
  });

  it("accepts an expiration date", () => {
    const expiresAt = new Date(Date.now() + 60_000);
    const reservation = reserveResource({
      resourceId: "res-1",
      amount: 1,
      holderId: "job-1",
      expiresAt,
    });

    expect(reservation.expiresAt).toEqual(expiresAt);
  });

  it("rejects non-positive amounts", () => {
    expect(() =>
      reserveResource({
        resourceId: "res-1",
        amount: -1,
        holderId: "job-1",
      }),
    ).toThrow("positive");
  });

  it("rejects past expiration", () => {
    expect(() =>
      reserveResource({
        resourceId: "res-1",
        amount: 1,
        holderId: "job-1",
        expiresAt: new Date(Date.now() - 1000),
      }),
    ).toThrow("future");
  });
});

describe("fulfillReservation", () => {
  it("marks reservation as fulfilled", () => {
    const reservation = reserveResource({
      resourceId: "res-1",
      amount: 2,
      holderId: "job-1",
    });

    const fulfilled = fulfillReservation(reservation);
    expect(fulfilled.status).toBe("fulfilled");
  });

  it("rejects non-pending reservations", () => {
    const reservation = reserveResource({
      resourceId: "res-1",
      amount: 2,
      holderId: "job-1",
    });
    const fulfilled = fulfillReservation(reservation);

    expect(() => fulfillReservation(fulfilled)).toThrow("Cannot fulfill");
  });
});

describe("cancelReservation", () => {
  it("marks reservation as cancelled", () => {
    const reservation = reserveResource({
      resourceId: "res-1",
      amount: 2,
      holderId: "job-1",
    });

    const cancelled = cancelReservation(reservation);
    expect(cancelled.status).toBe("cancelled");
  });
});

describe("totalReserved", () => {
  it("sums pending non-expired reservations", () => {
    const future = new Date(Date.now() + 60_000);
    const past = new Date(Date.now() - 60_000);

    const r1 = reserveResource({
      id: "r1",
      resourceId: "res-1",
      amount: 2,
      holderId: "j1",
      expiresAt: future,
    });
    const r2 = reserveResource({
      id: "r2",
      resourceId: "res-1",
      amount: 3,
      holderId: "j2",
    });
    const expired = {
      ...reserveResource({
        id: "r3",
        resourceId: "res-1",
        amount: 100,
        holderId: "j3",
        expiresAt: future,
      }),
      expiresAt: past,
    };
    const fulfilled = fulfillReservation(
      reserveResource({
        id: "r4",
        resourceId: "res-1",
        amount: 50,
        holderId: "j4",
      }),
    );

    expect(totalReserved([r1, r2, expired, fulfilled], "res-1")).toBe(5);
  });
});
