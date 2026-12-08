import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesK8Sv1GroupVersionKindSchema,
  type AkuityTypesK8SV1GroupVersionKind,
} from "./akuity-types-k8-sv1-group-version-kind.js";

export type AkuityOrganizationV1ResourceReferenceInfo = {
  groupVersionKind?: AkuityTypesK8SV1GroupVersionKind;
  id?: string;
  name?: string;
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ResourceReferenceInfoSchema: Schema<AkuityOrganizationV1ResourceReferenceInfo> =
  s.object<AkuityOrganizationV1ResourceReferenceInfo>(
    {
      groupVersionKind: s.optional(s.lazy(() => akuityTypesK8Sv1GroupVersionKindSchema)),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
