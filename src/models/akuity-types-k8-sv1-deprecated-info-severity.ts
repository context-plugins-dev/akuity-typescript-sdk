import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesK8SV1DeprecatedInfoSeverity = {
  DeprecatedInfoSeverityUnspecified: "DEPRECATED_INFO_SEVERITY_UNSPECIFIED",
  DeprecatedInfoSeverityLow: "DEPRECATED_INFO_SEVERITY_LOW",
  DeprecatedInfoSeverityMedium: "DEPRECATED_INFO_SEVERITY_MEDIUM",
  DeprecatedInfoSeverityHigh: "DEPRECATED_INFO_SEVERITY_HIGH",
  DeprecatedInfoSeverityCritical: "DEPRECATED_INFO_SEVERITY_CRITICAL",
} as const;
export type AkuityTypesK8SV1DeprecatedInfoSeverity =
  | (typeof AkuityTypesK8SV1DeprecatedInfoSeverity)[keyof typeof AkuityTypesK8SV1DeprecatedInfoSeverity]
  | (string & {});

export const akuityTypesK8Sv1DeprecatedInfoSeveritySchema: EnumSchema<AkuityTypesK8SV1DeprecatedInfoSeverity> =
  s.enumOf<AkuityTypesK8SV1DeprecatedInfoSeverity>(AkuityTypesK8SV1DeprecatedInfoSeverity);
