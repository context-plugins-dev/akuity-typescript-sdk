import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ArgoCdApplicationInfoSchema,
  type AkuityOrganizationV1ArgoCdApplicationInfo,
} from "./akuity-organization-v1-argo-cd-application-info.js";
import {
  akuityTypesK8Sv1DeprecatedInfoSchema,
  type AkuityTypesK8SV1DeprecatedInfo,
} from "./akuity-types-k8-sv1-deprecated-info.js";
import {
  akuityTypesK8Sv1ResourceCategorySchema,
  type AkuityTypesK8SV1ResourceCategory,
} from "./akuity-types-k8-sv1-resource-category.js";

export type AkuityOrganizationV1ClusterResource = {
  annotations?: Record<string, string>;
  argocdApplicationInfo?: AkuityOrganizationV1ArgoCdApplicationInfo;
  category?: AkuityTypesK8SV1ResourceCategory;
  clusterId?: string;
  columns?: Record<string, string>;
  createTime?: string;
  deleteTime?: string;
  deprecatedInfo?: AkuityTypesK8SV1DeprecatedInfo;
  group?: string;
  hasChildObjects?: boolean;
  instanceId?: string;
  kind?: string;
  labels?: Record<string, string>;
  name?: string;
  namespace?: string;
  ownerId?: string;
  referenceResources?: string[];
  uid?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ClusterResourceSchema: Schema<AkuityOrganizationV1ClusterResource> =
  s.object<AkuityOrganizationV1ClusterResource>(
    {
      annotations: s.optional(s.record(s.string(), s.string())),
      argocdApplicationInfo: s.optional(s.lazy(() => akuityOrganizationV1ArgoCdApplicationInfoSchema)),
      category: s.optional(s.lazy(() => akuityTypesK8Sv1ResourceCategorySchema)),
      clusterId: s.optional(s.string()),
      columns: s.optional(s.record(s.string(), s.string())),
      createTime: s.optional(s.string()),
      deleteTime: s.optional(s.string()),
      deprecatedInfo: s.optional(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSchema)),
      group: s.optional(s.string()),
      hasChildObjects: s.optional(s.boolean()),
      instanceId: s.optional(s.string()),
      kind: s.optional(s.string()),
      labels: s.optional(s.record(s.string(), s.string())),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      referenceResources: s.optional(s.array(s.string())),
      uid: s.optional(s.string()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
