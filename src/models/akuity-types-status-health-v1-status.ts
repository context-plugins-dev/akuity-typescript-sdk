import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesStatusHealthV1StatusCodeSchema,
  type AkuityTypesStatusHealthV1StatusCode,
} from "./akuity-types-status-health-v1-status-code.js";

export type AkuityTypesStatusHealthV1Status = {
  code?: AkuityTypesStatusHealthV1StatusCode;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesStatusHealthV1StatusSchema: Schema<AkuityTypesStatusHealthV1Status> =
  s.object<AkuityTypesStatusHealthV1Status>(
    {
      code: s.optional(s.lazy(() => akuityTypesStatusHealthV1StatusCodeSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
