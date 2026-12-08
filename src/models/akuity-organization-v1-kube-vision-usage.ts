import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiUsageSchema,
  type AkuityOrganizationV1AiUsage,
} from "./akuity-organization-v1-ai-usage.js";

export type AkuityOrganizationV1KubeVisionUsage = {
  aiUsage?: AkuityOrganizationV1AiUsage;
  apiResourceCount?: number;
  applicationCount?: number;
  clusterCount?: number;
  containerCount?: number;
  instanceCount?: number;
  nodeCount?: number;
  objectCount?: number;
  podCount?: number;
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KubeVisionUsageSchema: Schema<AkuityOrganizationV1KubeVisionUsage> =
  s.object<AkuityOrganizationV1KubeVisionUsage>(
    {
      aiUsage: s.optional(s.lazy(() => akuityOrganizationV1AiUsageSchema)),
      apiResourceCount: s.optional(s.int()),
      applicationCount: s.optional(s.int()),
      clusterCount: s.optional(s.int()),
      containerCount: s.optional(s.int()),
      instanceCount: s.optional(s.int()),
      nodeCount: s.optional(s.int()),
      objectCount: s.optional(s.int()),
      podCount: s.optional(s.int()),
      timestamp: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
