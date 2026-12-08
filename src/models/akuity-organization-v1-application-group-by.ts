import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1ApplicationGroupBy = {
  ApplicationGroupByUnspecified: "APPLICATION_GROUP_BY_UNSPECIFIED",
  ApplicationGroupByCluster: "APPLICATION_GROUP_BY_CLUSTER",
} as const;
export type AkuityOrganizationV1ApplicationGroupBy =
  | (typeof AkuityOrganizationV1ApplicationGroupBy)[keyof typeof AkuityOrganizationV1ApplicationGroupBy]
  | (string & {});

export const akuityOrganizationV1ApplicationGroupBySchema: EnumSchema<AkuityOrganizationV1ApplicationGroupBy> =
  s.enumOf<AkuityOrganizationV1ApplicationGroupBy>(AkuityOrganizationV1ApplicationGroupBy);
