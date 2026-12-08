import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GetKubernetesClusterDetailResponse = {
  cpuAllocatable?: number;
  cpuRequest?: number;
  cpuUsage?: number;
  id?: string;
  memoryAllocatable?: number;
  memoryRequest?: number;
  memoryUsage?: number;
  name?: string;
  nodeCount?: number;
  podAllocatable?: number;
  podRunning?: number;
  podTotal?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesClusterDetailResponseSchema: Schema<AkuityOrganizationV1GetKubernetesClusterDetailResponse> =
  s.object<AkuityOrganizationV1GetKubernetesClusterDetailResponse>(
    {
      cpuAllocatable: s.optional(s.float64()),
      cpuRequest: s.optional(s.float64()),
      cpuUsage: s.optional(s.float64()),
      id: s.optional(s.string()),
      memoryAllocatable: s.optional(s.float64()),
      memoryRequest: s.optional(s.float64()),
      memoryUsage: s.optional(s.float64()),
      name: s.optional(s.string()),
      nodeCount: s.optional(s.int()),
      podAllocatable: s.optional(s.int()),
      podRunning: s.optional(s.int()),
      podTotal: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
