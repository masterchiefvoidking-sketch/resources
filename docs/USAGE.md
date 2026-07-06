# Usage

Usage tracks measured consumption of resources over time.

## Purpose

While allocations track **commitment** (how much capacity is held), usage tracks **consumption** (how much was actually used). This distinction matters for:

- Capacity planning vs actual utilization
- Billing-adjacent reporting (without being a billing system)
- Identifying over/under-provisioned resources

## Operations

### measureUsage()

Records a usage measurement for a time period.

```typescript
const usage = measureUsage({
  resourceId: resource.id,
  amount: 1_500,
  periodStart: new Date("2026-01-01T00:00:00Z"),
  periodEnd: new Date("2026-01-01T01:00:00Z"),
  holderId: "worker-abc",
});
```

### aggregateUsage()

Sums usage records for a resource, optionally filtered by time window.

```typescript
const total = aggregateUsage(usages, resourceId, {
  start: periodStart,
  end: periodEnd,
});
```

### usageFromAllocations()

Derives a capacity commitment snapshot from active allocations. Useful when usage equals allocation (e.g., reserved slots).

```typescript
const committed = usageFromAllocations(allocations, resourceId);
```

## Usage vs Allocation

| Dimension | Allocation | Usage |
|-----------|-----------|-------|
| Question | How much is committed? | How much was consumed? |
| Timing | Point-in-time | Over a period |
| Reversible | Yes (release) | No (historical record) |

Example: A system allocates 8 GB RAM (allocation) but the process only uses 3.2 GB (usage).

## Reporting

Usage reports are a **product** of this repository. Integrating systems should:

1. Measure consumption at regular intervals or on events
2. Call `measureUsage()` to record measurements
3. Aggregate with `aggregateUsage()` for dashboards and alerts

This repository does not store usage persistently — it provides the measurement model and aggregation functions. Persistence is an infrastructure concern for consuming systems.

## Holder Scoping

Usage records may optionally include `holderId` to attribute consumption to a specific identity. This enables per-holder usage reports without coupling to the identity system.
