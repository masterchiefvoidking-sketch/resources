# Resource Model

The resource model is the canonical vocabulary for describing capacity in the personal digital ecosystem.

## Definition

A **resource** is anything that can be:

- **Consumed** — used up or depleted over time
- **Reserved** — held in advance before use
- **Allocated** — committed to a specific holder
- **Measured** — quantified through usage reports
- **Released** — returned to the available pool

Resources describe **capacity**, not work. They answer "how much is available?" not "what should run?"

## Core Types

### Resource

The top-level definition of a capacity dimension.

```typescript
interface Resource {
  id: string;
  type: ResourceType;
  name: string;
  capacity: Capacity;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
```

### ResourceType

A closed catalog of capacity dimensions (CPU, RAM, Token Budget, etc.). See [RESOURCE_TYPES.md](RESOURCE_TYPES.md).

### Capacity

The total measurable amount for a resource.

```typescript
interface Capacity {
  total: number;
  unit: string;
  limits?: Limits;
}
```

### Allocation

An active commitment of capacity to a holder (identified via the identity system).

```typescript
interface Allocation {
  id: string;
  resourceId: string;
  amount: number;
  holderId: string;
  status: "active" | "released";
  createdAt: Date;
  releasedAt?: Date;
}
```

### Reservation

A pre-commitment of capacity, held until fulfilled, expired, or cancelled.

```typescript
interface Reservation {
  id: string;
  resourceId: string;
  amount: number;
  holderId: string;
  status: "pending" | "fulfilled" | "expired" | "cancelled";
  createdAt: Date;
  expiresAt?: Date;
}
```

### Availability

A snapshot of remaining capacity.

```typescript
interface Availability {
  resourceId: string;
  total: number;
  allocated: number;
  reserved: number;
  available: number;
  utilization: number;
}
```

### Usage

Measured consumption over a time period.

```typescript
interface Usage {
  resourceId: string;
  amount: number;
  periodStart: Date;
  periodEnd: Date;
  measuredAt: Date;
  holderId?: string;
}
```

### Quota

A limit applied to consumption, optionally scoped to a holder and time period.

```typescript
interface Quota {
  resourceId: string;
  limit: number;
  period?: "second" | "minute" | "hour" | "day" | "month";
  holderId?: string;
}
```

## Lifecycle

```
Define Resource → Reserve (optional) → Validate → Allocate → Measure Usage → Release
```

1. **Define** — `createResource()` establishes a capacity dimension
2. **Reserve** — `reserveResource()` holds capacity for a future allocation
3. **Validate** — `validateAllocation()` checks quotas, limits, and availability
4. **Allocate** — `allocateResource()` commits capacity to a holder
5. **Measure** — `measureUsage()` records consumption
6. **Release** — `releaseResource()` returns capacity to the pool

## Relationships

```
Resource (1) ──→ (N) Allocation
Resource (1) ──→ (N) Reservation
Resource (1) ──→ (N) Usage
Holder (identity) ──→ (N) Allocation
Holder (identity) ──→ (N) Reservation
```

## Integration

This repository consumes:

- **identity** — holder references (`holderId`)
- **contracts** — resource definitions may be governed by contracts
- **events** — allocation and usage changes emit events (consumed by downstream systems)

This repository produces:

- Resource definitions
- Allocation and reservation records
- Availability snapshots
- Usage reports
