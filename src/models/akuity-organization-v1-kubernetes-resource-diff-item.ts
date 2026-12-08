import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1KubernetesResourceDiffItem = {
  group?: string;
  kind?: string;
  liveState?: string;
  name?: string;
  namespace?: string;
  normalizedLiveState?: string;
  predictedLiveState?: string;
  resourceVersion?: string;
  targetState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KubernetesResourceDiffItemSchema: Schema<AkuityOrganizationV1KubernetesResourceDiffItem> =
  s.object<AkuityOrganizationV1KubernetesResourceDiffItem>(
    {
      group: s.optional(s.string()),
      kind: s.optional(s.string()),
      liveState: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      normalizedLiveState: s.optional(s.string()),
      predictedLiveState: s.optional(s.string()),
      resourceVersion: s.optional(s.string()),
      targetState: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
