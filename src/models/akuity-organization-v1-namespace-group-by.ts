import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1NamespaceGroupBy = {
  NamespaceGroupByUnspecified: "NAMESPACE_GROUP_BY_UNSPECIFIED",
  NamespaceGroupByCluster: "NAMESPACE_GROUP_BY_CLUSTER",
} as const;
export type AkuityOrganizationV1NamespaceGroupBy =
  | (typeof AkuityOrganizationV1NamespaceGroupBy)[keyof typeof AkuityOrganizationV1NamespaceGroupBy]
  | (string & {});

export const akuityOrganizationV1NamespaceGroupBySchema: EnumSchema<AkuityOrganizationV1NamespaceGroupBy> =
  s.enumOf<AkuityOrganizationV1NamespaceGroupBy>(AkuityOrganizationV1NamespaceGroupBy);
