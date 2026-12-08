import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1ApplicationFiller = {
  ApplicationFillerUnspecified: "APPLICATION_FILLER_UNSPECIFIED",
  ApplicationFillerHealthStatus: "APPLICATION_FILLER_HEALTH_STATUS",
  ApplicationFillerSyncStatus: "APPLICATION_FILLER_SYNC_STATUS",
} as const;
export type AkuityOrganizationV1ApplicationFiller =
  | (typeof AkuityOrganizationV1ApplicationFiller)[keyof typeof AkuityOrganizationV1ApplicationFiller]
  | (string & {});

export const akuityOrganizationV1ApplicationFillerSchema: EnumSchema<AkuityOrganizationV1ApplicationFiller> =
  s.enumOf<AkuityOrganizationV1ApplicationFiller>(AkuityOrganizationV1ApplicationFiller);
