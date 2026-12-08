import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesStatusHealthV1StatusCode = {
  StatusCodeUnspecified: "STATUS_CODE_UNSPECIFIED",
  StatusCodeHealthy: "STATUS_CODE_HEALTHY",
  StatusCodeProgressing: "STATUS_CODE_PROGRESSING",
  StatusCodeDegraded: "STATUS_CODE_DEGRADED",
  StatusCodeUnknown: "STATUS_CODE_UNKNOWN",
} as const;
export type AkuityTypesStatusHealthV1StatusCode =
  | (typeof AkuityTypesStatusHealthV1StatusCode)[keyof typeof AkuityTypesStatusHealthV1StatusCode]
  | (string & {});

export const akuityTypesStatusHealthV1StatusCodeSchema: EnumSchema<AkuityTypesStatusHealthV1StatusCode> =
  s.enumOf<AkuityTypesStatusHealthV1StatusCode>(AkuityTypesStatusHealthV1StatusCode);
