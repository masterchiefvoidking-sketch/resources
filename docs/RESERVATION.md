# Reservation

Reservation is the pre-commitment of capacity before actual allocation.

## Purpose

Reservations hold capacity for future use without immediately allocating it. Common scenarios:

- A job queue reserving worker slots before dispatch
- A pipeline reserving token budget before a multi-step LLM workflow
- A scheduler holding GPU capacity during job preparation

## Operations

### reserveResource()

Creates a pending reservation.

```typescript
const reservation = reserveResource({
  resourceId: resource.id,
  amount: 4,
  holderId: "job-xyz",
  expiresAt: new Date(Date.now() + 300_000), // 5 minutes
});
```

### fulfillReservation()

Marks a reservation as fulfilled after the corresponding allocation is made.

```typescript
const fulfilled = fulfillReservation(reservation);
```

### cancelReservation()

Releases held capacity without allocating.

```typescript
const cancelled = cancelReservation(reservation);
```

## State Machine

```
pending ──fulfill──→ fulfilled
pending ──cancel──→ cancelled
pending ──expire──→ expired (implicit via expiresAt)
```

## Expiration

Reservations with `expiresAt` in the past are treated as inactive by `totalReserved()` even if status is still `pending`. Integrating systems should explicitly transition expired reservations to `expired` status via events or background processes.

## Capacity Accounting

Pending, non-expired reservations reduce available capacity alongside active allocations:

```
available = total - allocated - reserved
```

## Reservation vs Allocation

| Aspect | Reservation | Allocation |
|--------|-------------|------------|
| Commitment | Soft hold | Hard commit |
| Reversible | Cancel or expire | Release |
| Typical use | Pre-planning | Active use |

A typical flow: reserve → validate → allocate → fulfill reservation → release allocation.
