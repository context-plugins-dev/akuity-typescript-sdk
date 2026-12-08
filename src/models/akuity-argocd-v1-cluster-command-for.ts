import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1ClusterCommandFor = {
  ClusterCommandForUnspecified: "CLUSTER_COMMAND_FOR_UNSPECIFIED",
  ClusterCommandForKubectl: "CLUSTER_COMMAND_FOR_KUBECTL",
  ClusterCommandForEks: "CLUSTER_COMMAND_FOR_EKS",
  ClusterCommandForAkuityCli: "CLUSTER_COMMAND_FOR_AKUITY_CLI",
} as const;
export type AkuityArgocdV1ClusterCommandFor =
  | (typeof AkuityArgocdV1ClusterCommandFor)[keyof typeof AkuityArgocdV1ClusterCommandFor]
  | (string & {});

export const akuityArgocdV1ClusterCommandForSchema: EnumSchema<AkuityArgocdV1ClusterCommandFor> =
  s.enumOf<AkuityArgocdV1ClusterCommandFor>(AkuityArgocdV1ClusterCommandFor);
