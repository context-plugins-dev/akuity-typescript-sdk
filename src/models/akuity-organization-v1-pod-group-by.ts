import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1PodGroupBy = {
  PodGroupByUnspecified: "POD_GROUP_BY_UNSPECIFIED",
  PodGroupByCluster: "POD_GROUP_BY_CLUSTER",
  PodGroupByAvailabilityZone: "POD_GROUP_BY_AVAILABILITY_ZONE",
  PodGroupByRegion: "POD_GROUP_BY_REGION",
  PodGroupByNode: "POD_GROUP_BY_NODE",
} as const;
export type AkuityOrganizationV1PodGroupBy =
  | (typeof AkuityOrganizationV1PodGroupBy)[keyof typeof AkuityOrganizationV1PodGroupBy]
  | (string & {});

export const akuityOrganizationV1PodGroupBySchema: EnumSchema<AkuityOrganizationV1PodGroupBy> =
  s.enumOf<AkuityOrganizationV1PodGroupBy>(AkuityOrganizationV1PodGroupBy);
