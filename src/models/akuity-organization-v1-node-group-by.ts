import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1NodeGroupBy = {
  NodeGroupByUnspecified: "NODE_GROUP_BY_UNSPECIFIED",
  NodeGroupByCluster: "NODE_GROUP_BY_CLUSTER",
  NodeGroupByAvailabilityZone: "NODE_GROUP_BY_AVAILABILITY_ZONE",
  NodeGroupByRegion: "NODE_GROUP_BY_REGION",
  NodeGroupByHostname: "NODE_GROUP_BY_HOSTNAME",
} as const;
export type AkuityOrganizationV1NodeGroupBy =
  | (typeof AkuityOrganizationV1NodeGroupBy)[keyof typeof AkuityOrganizationV1NodeGroupBy]
  | (string & {});

export const akuityOrganizationV1NodeGroupBySchema: EnumSchema<AkuityOrganizationV1NodeGroupBy> =
  s.enumOf<AkuityOrganizationV1NodeGroupBy>(AkuityOrganizationV1NodeGroupBy);
