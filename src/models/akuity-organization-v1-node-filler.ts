import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1NodeFiller = {
  NodeFillerUnspecified: "NODE_FILLER_UNSPECIFIED",
  NodeFillerUsageCpu: "NODE_FILLER_USAGE_CPU",
  NodeFillerUsageMemory: "NODE_FILLER_USAGE_MEMORY",
  NodeFillerAllocatedPods: "NODE_FILLER_ALLOCATED_PODS",
  NodeFillerUsagePods: "NODE_FILLER_USAGE_PODS",
} as const;
export type AkuityOrganizationV1NodeFiller =
  | (typeof AkuityOrganizationV1NodeFiller)[keyof typeof AkuityOrganizationV1NodeFiller]
  | (string & {});

export const akuityOrganizationV1NodeFillerSchema: EnumSchema<AkuityOrganizationV1NodeFiller> =
  s.enumOf<AkuityOrganizationV1NodeFiller>(AkuityOrganizationV1NodeFiller);
