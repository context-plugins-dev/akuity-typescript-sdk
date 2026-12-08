import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesStatusReconciliationV1StatusCodeSchema,
  type AkuityTypesStatusReconciliationV1StatusCode,
} from "./akuity-types-status-reconciliation-v1-status-code.js";

export type AkuityTypesStatusReconciliationV1Status = {
  code?: AkuityTypesStatusReconciliationV1StatusCode;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesStatusReconciliationV1StatusSchema: Schema<AkuityTypesStatusReconciliationV1Status> =
  s.object<AkuityTypesStatusReconciliationV1Status>(
    {
      code: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1StatusCodeSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
