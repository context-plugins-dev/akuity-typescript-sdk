import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1ClusterSize = {
  ClusterSizeUnspecified: "CLUSTER_SIZE_UNSPECIFIED",
  ClusterSizeSmall: "CLUSTER_SIZE_SMALL",
  ClusterSizeMedium: "CLUSTER_SIZE_MEDIUM",
  ClusterSizeLarge: "CLUSTER_SIZE_LARGE",
  ClusterSizeAuto: "CLUSTER_SIZE_AUTO",
} as const;
export type AkuityArgocdV1ClusterSize =
  | (typeof AkuityArgocdV1ClusterSize)[keyof typeof AkuityArgocdV1ClusterSize]
  | (string & {});

export const akuityArgocdV1ClusterSizeSchema: EnumSchema<AkuityArgocdV1ClusterSize> =
  s.enumOf<AkuityArgocdV1ClusterSize>(AkuityArgocdV1ClusterSize);
