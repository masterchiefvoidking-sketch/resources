# resources

Canonical resource management infrastructure for the personal digital ecosystem.

Resources represent anything that can be consumed, reserved, allocated, measured, or released by systems. This repository defines and manages computational and operational resources — the shared language for capacity, allocation, and consumption across the ecosystem.

## Mission

Provide a common resource model for every future system.

## What This Repository Is

**Infrastructure** that:

- **Consumes:** identity, contracts, events
- **Produces:** resource definitions, allocations, reservations, availability, usage reports

Resources describe capacity. They do not execute work.

## What This Repository Is Not

- Finance, billing, or accounting
- A cloud provider, operating system, scheduler, or orchestrator

See [docs/NON_GOALS.md](docs/NON_GOALS.md) for details.

## Resource Types

CPU, RAM, Disk, Storage, GPU, VRAM, Network, Bandwidth, Token Budget, API Budget, Execution Time, Browser Instance, Model Instance, Queue Slot, Worker, Energy, Money.

See [docs/RESOURCE_TYPES.md](docs/RESOURCE_TYPES.md) for the full catalog.

## Core Concepts

| Concept | Description |
|---------|-------------|
| **Resource** | A defined capacity dimension |
| **Allocation** | Active commitment of capacity to a holder |
| **Reservation** | Pre-commitment held until fulfilled or expired |
| **Capacity** | Total measurable amount for a resource |
| **Availability** | Remaining uncommitted capacity |
| **Usage** | Measured consumption over a time period |
| **Quota** | Limit applied to a holder or resource |

## API

```typescript
import {
  createResource,
  allocateResource,
  releaseResource,
  reserveResource,
  calculateAvailability,
  measureUsage,
  validateAllocation,
} from "@ecosystem/resources";
```

## Documentation

- [Resource Model](docs/RESOURCE_MODEL.md)
- [Resource Types](docs/RESOURCE_TYPES.md)
- [Allocation](docs/ALLOCATION.md)
- [Reservation](docs/RESERVATION.md)
- [Capacity](docs/CAPACITY.md)
- [Limits](docs/LIMITS.md)
- [Usage](docs/USAGE.md)
- [Non-Goals](docs/NON_GOALS.md)
- [Decisions](docs/DECISIONS.md)

## Development

```bash
npm install
npm test
npm run build
npm run typecheck
npm run lint
npm audit
```

## License

MIT
