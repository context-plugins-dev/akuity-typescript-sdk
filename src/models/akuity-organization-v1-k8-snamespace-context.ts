import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1K8SNamespaceContext = {
  clusterId?: string;
  instanceId?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1K8SNamespaceContextSchema: Schema<AkuityOrganizationV1K8SNamespaceContext> =
  s.object<AkuityOrganizationV1K8SNamespaceContext>(
    {
      clusterId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
