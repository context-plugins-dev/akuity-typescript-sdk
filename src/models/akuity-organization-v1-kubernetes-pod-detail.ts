import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1KubernetesPodStatusSchema,
  type AkuityOrganizationV1KubernetesPodStatus,
} from "./akuity-organization-v1-kubernetes-pod-status.js";

export type AkuityOrganizationV1KubernetesPodDetail = {
  availabilityZone?: string;
  clusterName?: string;
  id?: string;
  instanceId?: string;
  instanceName?: string;
  name?: string;
  namespace?: string;
  nodeName?: string;
  region?: string;
  status?: AkuityOrganizationV1KubernetesPodStatus;
  usageCpu?: number;
  usageMemory?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KubernetesPodDetailSchema: Schema<AkuityOrganizationV1KubernetesPodDetail> =
  s.object<AkuityOrganizationV1KubernetesPodDetail>(
    {
      availabilityZone: s.optional(s.string()),
      clusterName: s.optional(s.string()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      instanceName: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      nodeName: s.optional(s.string()),
      region: s.optional(s.string()),
      status: s.optional(s.lazy(() => akuityOrganizationV1KubernetesPodStatusSchema)),
      usageCpu: s.optional(s.float64()),
      usageMemory: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
