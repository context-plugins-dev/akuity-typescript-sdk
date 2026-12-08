import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesStatusReconciliationV1StatusCode = {
  StatusCodeUnspecified: "STATUS_CODE_UNSPECIFIED",
  StatusCodeSuccessful: "STATUS_CODE_SUCCESSFUL",
  StatusCodeProgressing: "STATUS_CODE_PROGRESSING",
  StatusCodeFailed: "STATUS_CODE_FAILED",
} as const;
export type AkuityTypesStatusReconciliationV1StatusCode =
  | (typeof AkuityTypesStatusReconciliationV1StatusCode)[keyof typeof AkuityTypesStatusReconciliationV1StatusCode]
  | (string & {});

export const akuityTypesStatusReconciliationV1StatusCodeSchema: EnumSchema<AkuityTypesStatusReconciliationV1StatusCode> =
  s.enumOf<AkuityTypesStatusReconciliationV1StatusCode>(AkuityTypesStatusReconciliationV1StatusCode);
