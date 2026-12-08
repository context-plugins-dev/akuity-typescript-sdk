import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GetKubernetesLogsResponse = {
  containerName?: string;
  content?: string;
  last?: boolean;
  podName?: string;
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesLogsResponseSchema: Schema<AkuityOrganizationV1GetKubernetesLogsResponse> =
  s.object<AkuityOrganizationV1GetKubernetesLogsResponse>(
    {
      containerName: s.optional(s.string()),
      content: s.optional(s.string()),
      last: s.optional(s.boolean()),
      podName: s.optional(s.string()),
      timestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
