# Limits

Limits constrain how capacity can be requested and consumed.

## Definition

```typescript
interface Limits {
  min?: number;
  max?: number;
  ratePerSecond?: number;
  burst?: number;
}
```

## Fields

### min

Minimum allocation or reservation amount. Requests below this are rejected by `validateAllocation()`.

Example: GPU resources may require a minimum of 1 device.

### max

Maximum single allocation or reservation amount. Requests above this are rejected regardless of available capacity.

Example: A token budget resource may cap single requests at 100,000 tokens.

### ratePerSecond

Sustained consumption rate limit. Enforcement is the responsibility of integrating systems; this library stores the limit on the resource definition.

Example: API Budget with `ratePerSecond: 100` allows 100 requests per second sustained.

### burst

Short-term burst allowance above the sustained rate. Works with `ratePerSecond` for token-bucket style limiting.

Example: `ratePerSecond: 10, burst: 50` allows bursts up to 50 before throttling to 10/sec.

## Validation

`validateAllocation()` checks `min` and `max` against the requested amount. Rate and burst limits are advisory in this library — rate enforcement requires integrating systems with temporal state.

## Quotas vs Limits

| Concept | Scope | Purpose |
|---------|-------|---------|
| **Limits** | Per-request on the resource | Bound individual allocation size |
| **Quota** | Per-holder, optionally per-period | Bound cumulative consumption |

Limits are attached to the resource definition. Quotas are passed to `validateAllocation()` at request time.

## Examples

```typescript
// CPU with per-request bounds
createResource({
  type: "CPU",
  name: "compute",
  capacity: {
    total: 32,
    unit: "cores",
    limits: { min: 1, max: 16 },
  },
});

// API budget with rate limiting metadata
createResource({
  type: "API Budget",
  name: "external-api",
  capacity: {
    total: 1_000_000,
    unit: "requests",
    limits: { ratePerSecond: 100, burst: 500 },
  },
});
```
