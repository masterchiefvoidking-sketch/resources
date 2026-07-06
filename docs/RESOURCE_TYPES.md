# Resource Types

The initial catalog of resource types for Generation 2 infrastructure.

## Computational

| Type | Default Unit | Description |
|------|-------------|-------------|
| **CPU** | cores | Processor compute capacity |
| **RAM** | bytes | Volatile memory |
| **GPU** | devices | Graphics/compute accelerator devices |
| **VRAM** | bytes | GPU memory |

## Storage

| Type | Default Unit | Description |
|------|-------------|-------------|
| **Disk** | bytes | Local block storage |
| **Storage** | bytes | General-purpose persistent storage |

## Network

| Type | Default Unit | Description |
|------|-------------|-------------|
| **Network** | connections | Concurrent network connections |
| **Bandwidth** | bytes/sec | Data transfer rate |

## API and Token Budgets

| Type | Default Unit | Description |
|------|-------------|-------------|
| **Token Budget** | tokens | LLM token consumption allowance |
| **API Budget** | requests | API call quota |

## Execution

| Type | Default Unit | Description |
|------|-------------|-------------|
| **Execution Time** | milliseconds | Wall-clock or CPU time allowance |
| **Browser Instance** | instances | Headless or automated browser slots |
| **Model Instance** | instances | Local or loaded model runtime slots |
| **Queue Slot** | slots | Job queue concurrency |
| **Worker** | workers | Generic worker process slots |

## Physical and Economic

| Type | Default Unit | Description |
|------|-------------|-------------|
| **Energy** | watt-hours | Power consumption |
| **Money** | units | Measurable economic capacity (not accounting) |

## Notes

- **Money** is modeled as a measurable resource for capacity planning, not as a ledger or accounting system.
- **Disk** vs **Storage** — Disk refers to local block devices; Storage is the abstract persistent capacity dimension.
- **Token Budget** vs **API Budget** — Token Budget tracks LLM tokens; API Budget tracks discrete API calls.
- Units are defaults; resources may specify custom units via `capacity.unit`.

## Extensibility

New resource types require a catalog update to `RESOURCE_TYPES` in `src/resource.ts` and documentation here. Ad-hoc type strings are rejected by `isResourceType()`.
