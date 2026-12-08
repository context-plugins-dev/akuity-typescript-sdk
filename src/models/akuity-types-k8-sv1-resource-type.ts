import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesK8Sv1ColumnInfoSchema,
  type AkuityTypesK8SV1ColumnInfo,
} from "./akuity-types-k8-sv1-column-info.js";
import {
  akuityTypesK8Sv1DeprecatedInfoSchema,
  type AkuityTypesK8SV1DeprecatedInfo,
} from "./akuity-types-k8-sv1-deprecated-info.js";
import {
  akuityTypesK8Sv1GroupVersionKindSchema,
  type AkuityTypesK8SV1GroupVersionKind,
} from "./akuity-types-k8-sv1-group-version-kind.js";
import {
  akuityTypesK8Sv1ResourceCategorySchema,
  type AkuityTypesK8SV1ResourceCategory,
} from "./akuity-types-k8-sv1-resource-category.js";

export type AkuityTypesK8SV1ResourceType = {
  category?: AkuityTypesK8SV1ResourceCategory;
  clusterScoped?: boolean;
  columns?: AkuityTypesK8SV1ColumnInfo[];
  deprecatedInfo?: AkuityTypesK8SV1DeprecatedInfo;
  groupVersionKind?: AkuityTypesK8SV1GroupVersionKind;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesK8Sv1ResourceTypeSchema: Schema<AkuityTypesK8SV1ResourceType> =
  s.object<AkuityTypesK8SV1ResourceType>(
    {
      category: s.optional(s.lazy(() => akuityTypesK8Sv1ResourceCategorySchema)),
      clusterScoped: s.optional(s.boolean()),
      columns: s.optional(s.array(s.lazy(() => akuityTypesK8Sv1ColumnInfoSchema))),
      deprecatedInfo: s.optional(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSchema)),
      groupVersionKind: s.optional(s.lazy(() => akuityTypesK8Sv1GroupVersionKindSchema)),
    },
    { additionalProperties: s.json() },
  );
