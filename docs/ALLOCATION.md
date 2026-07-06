# Allocation

Allocation is the active commitment of resource capacity to a holder.

## Purpose

When a system needs capacity — CPU cores for a worker, tokens for an LLM call, a browser instance for automation — it **allocates** that capacity. Allocation records who holds what and how much.

## Operations

### allocateResource()

Creates a new active allocation.

```typescript
const allocation = allocateResource(existingAllocations, {
  resourceId: resource.id,
  amount: 2,
  holderId: "worker-abc",
});
```

Requirements:

- `amount` must be positive
- `holderId` must be a non-empty identity reference
- Capacity validation should precede allocation via `validateAllocation()`

### releaseResource()

Returns capacity to the available pool.

```typescript
const released = releaseResource(allocations, allocationId);
```

A released allocation:

- Has `status: "released"`
- Records `releasedAt` timestamp
- No longer counts toward allocated capacity

## State Machine

```
active ──release──→ released
```

Allocations cannot transition from `released` back to `active`. A new allocation must be created.

## Holder Identity

`holderId` references an identity from the identity system. This repository does not resolve or validate identities — it stores the reference.

## Capacity Accounting

Active allocations reduce available capacity:

```
available = total - allocated - reserved
```

Use `totalAllocated()` or `calculateAvailability()` to query current state.

## Events

Allocation changes (create, release) should emit events for downstream consumers. Event emission is the responsibility of integrating systems, not this library.
