# Non-Goals

Explicit boundaries for the resources repository.

## Not Finance

This repository models **Money** as a measurable resource for capacity planning. It is not:

- A ledger or double-entry accounting system
- A billing or invoicing platform
- A payment processor
- A budget approval workflow

Financial systems may consume usage reports from this repository but own all monetary transactions.

## Not Billing

Usage reports produced here may inform billing decisions in external systems. This repository does not:

- Calculate costs or prices
- Generate invoices
- Track payments or balances
- Apply discounts or credits

## Not a Cloud Provider

Resources describe capacity dimensions abstractly. This repository does not:

- Provision virtual machines or containers
- Manage cloud provider APIs
- Handle infrastructure-as-code
- Monitor hardware health

## Not an Operating System

This repository does not:

- Schedule processes or threads
- Manage memory pages or file systems
- Enforce OS-level resource limits (cgroups, ulimit)
- Interact with kernel resource APIs

OS-level enforcement may use this model as a vocabulary but is out of scope.

## Not a Scheduler

Resources describe **what capacity exists**. Schedulers decide **what work runs**. This repository does not:

- Queue or prioritize jobs
- Dispatch work to workers
- Implement fair-share or priority scheduling
- Handle retries or dead-letter queues

## Not an Orchestrator

This repository does not:

- Deploy services
- Manage service discovery
- Handle rolling updates or health checks
- Coordinate distributed systems

## Not Identity

`holderId` is an opaque reference. This repository does not:

- Authenticate or authorize holders
- Resolve identity records
- Manage permissions or roles

Identity is consumed from the identity system.

## Not Persistent Storage

This library provides pure functions over in-memory data structures. It does not:

- Persist resources, allocations, or usage to a database
- Provide an API server or RPC interface
- Handle concurrent access or locking

Persistence and serving layers are infrastructure concerns for integrating systems.

## Summary

**Resources describe capacity. They do not execute work.**

Everything outside defining, allocating, reserving, measuring, and validating capacity belongs in other systems.
