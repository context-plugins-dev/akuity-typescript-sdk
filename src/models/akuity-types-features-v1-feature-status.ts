import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesFeaturesV1FeatureStatus = {
  FeatureStatusUnspecified: "FEATURE_STATUS_UNSPECIFIED",
  FeatureStatusNotAvailable: "FEATURE_STATUS_NOT_AVAILABLE",
  FeatureStatusEnabled: "FEATURE_STATUS_ENABLED",
  FeatureStatusDisabled: "FEATURE_STATUS_DISABLED",
} as const;
export type AkuityTypesFeaturesV1FeatureStatus =
  | (typeof AkuityTypesFeaturesV1FeatureStatus)[keyof typeof AkuityTypesFeaturesV1FeatureStatus]
  | (string & {});

export const akuityTypesFeaturesV1FeatureStatusSchema: EnumSchema<AkuityTypesFeaturesV1FeatureStatus> =
  s.enumOf<AkuityTypesFeaturesV1FeatureStatus>(AkuityTypesFeaturesV1FeatureStatus);
