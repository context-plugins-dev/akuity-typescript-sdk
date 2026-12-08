import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1NamespaceDetail = {
  clusterId?: string;
  fillValue?: number;
  groups?: string[];
  id?: string;
  instanceId?: string;
  name?: string;
  podCount?: number;
  requestCpu?: number;
  requestMemory?: number;
  runningPodCount?: number;
  usageCpu?: number;
  usageMemory?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1NamespaceDetailSchema: Schema<AkuityOrganizationV1NamespaceDetail> =
  s.object<AkuityOrganizationV1NamespaceDetail>(
    {
      clusterId: s.optional(s.string()),
      fillValue: s.optional(s.float64()),
      groups: s.optional(s.array(s.string())),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
      podCount: s.optional(s.int()),
      requestCpu: s.optional(s.float64()),
      requestMemory: s.optional(s.float64()),
      runningPodCount: s.optional(s.int()),
      usageCpu: s.optional(s.float64()),
      usageMemory: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
