import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1DirectClusterType = {
  DirectClusterTypeUpbound: "DIRECT_CLUSTER_TYPE_UPBOUND",
  DirectClusterTypeKargo: "DIRECT_CLUSTER_TYPE_KARGO",
} as const;
export type AkuityArgocdV1DirectClusterType =
  | (typeof AkuityArgocdV1DirectClusterType)[keyof typeof AkuityArgocdV1DirectClusterType]
  | (string & {});

export const akuityArgocdV1DirectClusterTypeSchema: EnumSchema<AkuityArgocdV1DirectClusterType> =
  s.enumOf<AkuityArgocdV1DirectClusterType>(AkuityArgocdV1DirectClusterType);
