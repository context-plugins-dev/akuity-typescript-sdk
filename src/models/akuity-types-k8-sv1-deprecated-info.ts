import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesK8Sv1DeprecatedInfoSeveritySchema,
  type AkuityTypesK8SV1DeprecatedInfoSeverity,
} from "./akuity-types-k8-sv1-deprecated-info-severity.js";
import {
  akuityTypesK8Sv1GroupVersionKindSchema,
  type AkuityTypesK8SV1GroupVersionKind,
} from "./akuity-types-k8-sv1-group-version-kind.js";

export type AkuityTypesK8SV1DeprecatedInfo = {
  clusterId?: string;
  deprecated?: boolean;
  deprecatedIn?: string;
  groupVersionKind?: AkuityTypesK8SV1GroupVersionKind;
  instanceId?: string;
  kubernetesVersion?: string;
  message?: string;
  migrateTo?: AkuityTypesK8SV1GroupVersionKind;
  resourceCount?: number;
  severity?: AkuityTypesK8SV1DeprecatedInfoSeverity;
  unavailableIn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesK8Sv1DeprecatedInfoSchema: Schema<AkuityTypesK8SV1DeprecatedInfo> =
  s.object<AkuityTypesK8SV1DeprecatedInfo>(
    {
      clusterId: s.optional(s.string()),
      deprecated: s.optional(s.boolean()),
      deprecatedIn: s.optional(s.string()),
      groupVersionKind: s.optional(s.lazy(() => akuityTypesK8Sv1GroupVersionKindSchema)),
      instanceId: s.optional(s.string()),
      kubernetesVersion: s.optional(s.string()),
      message: s.optional(s.string()),
      migrateTo: s.optional(s.lazy(() => akuityTypesK8Sv1GroupVersionKindSchema)),
      resourceCount: s.optional(s.int()),
      severity: s.optional(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSeveritySchema)),
      unavailableIn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
