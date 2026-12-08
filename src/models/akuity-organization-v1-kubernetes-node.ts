import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1KubernetesNode = {
  allocatedPods?: string;
  availabilityZone?: string;
  clusterName?: string;
  cri?: string;
  fillValue?: number;
  groups?: string[];
  hostname?: string;
  id?: string;
  instanceId?: string;
  instanceName?: string;
  kubeletVersion?: string;
  name?: string;
  platform?: string;
  region?: string;
  usageCpu?: number;
  usageMemory?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KubernetesNodeSchema: Schema<AkuityOrganizationV1KubernetesNode> =
  s.object<AkuityOrganizationV1KubernetesNode>(
    {
      allocatedPods: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      clusterName: s.optional(s.string()),
      cri: s.optional(s.string()),
      fillValue: s.optional(s.float64()),
      groups: s.optional(s.array(s.string())),
      hostname: s.optional(s.string()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      instanceName: s.optional(s.string()),
      kubeletVersion: s.optional(s.string()),
      name: s.optional(s.string()),
      platform: s.optional(s.string()),
      region: s.optional(s.string()),
      usageCpu: s.optional(s.float64()),
      usageMemory: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
