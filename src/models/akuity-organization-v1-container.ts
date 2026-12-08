import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ContainerStatusSchema,
  type AkuityOrganizationV1ContainerStatus,
} from "./akuity-organization-v1-container-status.js";
import {
  akuityOrganizationV1ContainerTypeSchema,
  type AkuityOrganizationV1ContainerType,
} from "./akuity-organization-v1-container-type.js";

export type AkuityOrganizationV1Container = {
  clusterId?: string;
  cpuLimit?: number;
  cpuRequest?: number;
  cpuUsage?: number;
  id?: string;
  image?: string;
  imageDigest?: string;
  imageTag?: string;
  instanceId?: string;
  memoryLimit?: number;
  memoryRequest?: number;
  memoryUsage?: number;
  name?: string;
  namespace?: string;
  nodeName?: string;
  podId?: string;
  podName?: string;
  startTime?: string;
  status?: AkuityOrganizationV1ContainerStatus;
  type?: AkuityOrganizationV1ContainerType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ContainerSchema: Schema<AkuityOrganizationV1Container> =
  s.object<AkuityOrganizationV1Container>(
    {
      clusterId: s.optional(s.string()),
      cpuLimit: s.optional(s.float64()),
      cpuRequest: s.optional(s.float64()),
      cpuUsage: s.optional(s.float64()),
      id: s.optional(s.string()),
      image: s.optional(s.string()),
      imageDigest: s.optional(s.string()),
      imageTag: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      memoryLimit: s.optional(s.float64()),
      memoryRequest: s.optional(s.float64()),
      memoryUsage: s.optional(s.float64()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      nodeName: s.optional(s.string()),
      podId: s.optional(s.string()),
      podName: s.optional(s.string()),
      startTime: s.optional(s.string()),
      status: s.optional(s.lazy(() => akuityOrganizationV1ContainerStatusSchema)),
      type: s.optional(s.lazy(() => akuityOrganizationV1ContainerTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
