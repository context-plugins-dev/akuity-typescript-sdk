import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1PodFiller = {
  PodFillerUnspecified: "POD_FILLER_UNSPECIFIED",
  PodFillerUsageCpu: "POD_FILLER_USAGE_CPU",
  PodFillerUsageMemory: "POD_FILLER_USAGE_MEMORY",
  PodFillerStatus: "POD_FILLER_STATUS",
} as const;
export type AkuityOrganizationV1PodFiller =
  | (typeof AkuityOrganizationV1PodFiller)[keyof typeof AkuityOrganizationV1PodFiller]
  | (string & {});

export const akuityOrganizationV1PodFillerSchema: EnumSchema<AkuityOrganizationV1PodFiller> =
  s.enumOf<AkuityOrganizationV1PodFiller>(AkuityOrganizationV1PodFiller);
