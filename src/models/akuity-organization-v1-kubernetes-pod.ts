import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1KubernetesPod = {
  clusterName?: string;
  fillValue?: number;
  groups?: string[];
  id?: string;
  instanceId?: string;
  instanceName?: string;
  name?: string;
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KubernetesPodSchema: Schema<AkuityOrganizationV1KubernetesPod> =
  s.object<AkuityOrganizationV1KubernetesPod>(
    {
      clusterName: s.optional(s.string()),
      fillValue: s.optional(s.float64()),
      groups: s.optional(s.array(s.string())),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      instanceName: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
