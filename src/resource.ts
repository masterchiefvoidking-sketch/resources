/**
 * Canonical resource types for the personal digital ecosystem.
 * Each type represents a measurable, allocatable capacity dimension.
 */
export const RESOURCE_TYPES = [
  "CPU",
  "RAM",
  "Disk",
  "Storage",
  "GPU",
  "VRAM",
  "Network",
  "Bandwidth",
  "Token Budget",
  "API Budget",
  "Execution Time",
  "Browser Instance",
  "Model Instance",
  "Queue Slot",
  "Worker",
  "Energy",
  "Money",
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

/** Rate and burst constraints applied to a resource capacity. */
export interface Limits {
  readonly min?: number;
  readonly max?: number;
  readonly ratePerSecond?: number;
  readonly burst?: number;
}

/** Total measurable capacity for a resource. */
export interface Capacity {
  readonly total: number;
  readonly unit: string;
  readonly limits?: Limits;
}

/** A consumable, measurable resource definition. */
export interface Resource {
  readonly id: string;
  readonly type: ResourceType;
  readonly name: string;
  readonly capacity: Capacity;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/** Input for creating a new resource. */
export interface CreateResourceInput {
  readonly type: ResourceType;
  readonly name: string;
  readonly capacity: Capacity;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly id?: string;
}

const DEFAULT_UNITS: Record<ResourceType, string> = {
  CPU: "cores",
  RAM: "bytes",
  Disk: "bytes",
  Storage: "bytes",
  GPU: "devices",
  VRAM: "bytes",
  Network: "connections",
  Bandwidth: "bytes/sec",
  "Token Budget": "tokens",
  "API Budget": "requests",
  "Execution Time": "milliseconds",
  "Browser Instance": "instances",
  "Model Instance": "instances",
  "Queue Slot": "slots",
  Worker: "workers",
  Energy: "watt-hours",
  Money: "units",
};

function generateId(): string {
  return crypto.randomUUID();
}

/** Returns the default unit for a resource type. */
export function defaultUnitForType(type: ResourceType): string {
  return DEFAULT_UNITS[type];
}

/** Creates a new resource definition. */
export function createResource(input: CreateResourceInput): Resource {
  const now = new Date();
  const unit = input.capacity.unit || defaultUnitForType(input.type);

  if (input.capacity.total < 0) {
    throw new Error("Resource capacity total must be non-negative");
  }

  return {
    id: input.id ?? generateId(),
    type: input.type,
    name: input.name,
    capacity: {
      ...input.capacity,
      unit,
    },
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}

/** Type guard for resource type strings. */
export function isResourceType(value: string): value is ResourceType {
  return (RESOURCE_TYPES as readonly string[]).includes(value);
}
