# Capacity

Capacity describes the total measurable amount available for a resource.

## Definition

```typescript
interface Capacity {
  total: number;
  unit: string;
  limits?: Limits;
}
```

- **total** — maximum capacity for the resource (non-negative)
- **unit** — measurement unit (cores, bytes, tokens, etc.)
- **limits** — optional per-request constraints (see [LIMITS.md](LIMITS.md))

## Availability

Availability is the real-time snapshot of uncommitted capacity.

```typescript
const availability = calculateAvailability(resource, allocations, reservations);
```

Returns:

| Field | Meaning |
|-------|---------|
| `total` | Resource capacity total |
| `allocated` | Sum of active allocations |
| `reserved` | Sum of pending, non-expired reservations |
| `available` | `total - allocated - reserved` (floored at 0) |
| `utilization` | `(allocated + reserved) / total` (0–1) |

## hasCapacity()

Quick check for whether a requested amount can be satisfied:

```typescript
if (hasCapacity(resource, allocations, reservations, requestedAmount)) {
  // proceed with allocation
}
```

## Design Principles

1. **Capacity is declarative** — resources declare what exists; systems decide how to use it
2. **No overcommit by default** — `validateAllocation()` rejects requests exceeding available capacity
3. **Zero-safe** — a resource with `total: 0` reports 0 available and 0 utilization (not NaN)
4. **Immutable snapshots** — availability is computed from current state, not stored

## Relationship to Usage

Capacity answers "how much can be committed?" Usage answers "how much was consumed?" They are complementary:

- **Capacity** — allocation and reservation tracking (commitment)
- **Usage** — measurement over time (consumption)

A system may allocate 8 CPU cores (capacity) while measuring 6.2 cores of actual utilization (usage).
