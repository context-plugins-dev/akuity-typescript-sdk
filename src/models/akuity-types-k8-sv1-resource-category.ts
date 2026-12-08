import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesK8SV1ResourceCategory = {
  ResourceCategoryUnspecified: "RESOURCE_CATEGORY_UNSPECIFIED",
  ResourceCategoryWorkloads: "RESOURCE_CATEGORY_WORKLOADS",
  ResourceCategoryNetworking: "RESOURCE_CATEGORY_NETWORKING",
  ResourceCategoryStorage: "RESOURCE_CATEGORY_STORAGE",
  ResourceCategoryConfiguration: "RESOURCE_CATEGORY_CONFIGURATION",
  ResourceCategoryResourcePolicy: "RESOURCE_CATEGORY_RESOURCE_POLICY",
  ResourceCategoryRbac: "RESOURCE_CATEGORY_RBAC",
  ResourceCategoryClusterManagement: "RESOURCE_CATEGORY_CLUSTER_MANAGEMENT",
  ResourceCategoryAdmission: "RESOURCE_CATEGORY_ADMISSION",
  ResourceCategoryCustomResource: "RESOURCE_CATEGORY_CUSTOM_RESOURCE",
  ResourceCategoryOthers: "RESOURCE_CATEGORY_OTHERS",
} as const;
export type AkuityTypesK8SV1ResourceCategory =
  | (typeof AkuityTypesK8SV1ResourceCategory)[keyof typeof AkuityTypesK8SV1ResourceCategory]
  | (string & {});

export const akuityTypesK8Sv1ResourceCategorySchema: EnumSchema<AkuityTypesK8SV1ResourceCategory> =
  s.enumOf<AkuityTypesK8SV1ResourceCategory>(AkuityTypesK8SV1ResourceCategory);
