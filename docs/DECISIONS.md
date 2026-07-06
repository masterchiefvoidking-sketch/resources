# Decisions

Architecture and design decisions for the resources repository.

## D-001: Capacity, Not Execution

**Decision:** Resources model capacity dimensions only. No scheduling, orchestration, or work execution.

**Rationale:** A shared resource vocabulary must be usable by schedulers, orchestrators, and applications alike without prescribing execution semantics.

## D-002: Pure Functions Over State

**Decision:** Core operations are pure functions that accept state and return new records. No internal mutable store.

**Rationale:** Persistence, concurrency, and serving are infrastructure concerns. Pure functions are testable, composable, and portable across runtimes.

## D-003: Closed Resource Type Catalog

**Decision:** Resource types are a fixed const array, not an open string type.

**Rationale:** A canonical catalog prevents fragmentation. New types require explicit addition, ensuring ecosystem-wide consistency.

## D-004: Opaque Holder References

**Decision:** `holderId` is a string reference to the identity system. No identity resolution in this repository.

**Rationale:** Separation of concerns. Identity owns authentication, authorization, and entity resolution.

## D-005: Allocation and Reservation as Separate Concepts

**Decision:** Reservations (soft holds) and allocations (hard commits) are distinct types with separate lifecycles.

**Rationale:** Many systems need to hold capacity before committing. Merging these concepts would force awkward workarounds.

## D-006: Money as Resource, Not Ledger

**Decision:** Money is a resource type with measurable units, not an accounting primitive.

**Rationale:** Capacity planning often involves economic constraints. Modeling money as capacity (not ledger) keeps this repository out of finance.

## D-007: Validate Before Allocate

**Decision:** `validateAllocation()` is a separate explicit step, not embedded in `allocateResource()`.

**Rationale:** Callers may validate without allocating (dry-run, UI previews). Separation keeps each function single-purpose.

## D-008: Immutable Records

**Decision:** Resource, Allocation, Reservation, and Usage records use `readonly` fields. State changes produce new records.

**Rationale:** Immutability simplifies reasoning, enables event sourcing patterns, and prevents accidental mutation.

## D-009: Default Units per Type

**Decision:** Each resource type has a default unit. Custom units are allowed but defaults reduce boilerplate.

**Rationale:** Consistent units across the ecosystem improve interoperability.

## D-010: ESM-First Module Format

**Decision:** Package uses `"type": "module"` with NodeNext resolution.

**Rationale:** Aligns with modern Node.js and ecosystem direction.

## D-011: No Event Emission in Core Library

**Decision:** The library does not emit events. Integrating systems emit events when state changes are persisted.

**Rationale:** Event infrastructure varies across deployments. The library stays transport-agnostic.

## D-012: Generation 2 Infrastructure

**Decision:** This repository is Generation 2 infrastructure, consuming identity, contracts, and events from sibling repositories.

**Rationale:** Establishes clear dependency direction and ecosystem layering.
