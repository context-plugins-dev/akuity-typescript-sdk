import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoInstanceSchema,
  type AkuityKargoV1KargoInstance,
} from "./akuity-kargo-v1-kargo-instance.js";

export type AkuityKargoV1GetKargoInstanceResponse = {
  instance?: AkuityKargoV1KargoInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetKargoInstanceResponseSchema: Schema<AkuityKargoV1GetKargoInstanceResponse> =
  s.object<AkuityKargoV1GetKargoInstanceResponse>(
    {
      instance: s.optional(s.lazy(() => akuityKargoV1KargoInstanceSchema)),
    },
    { additionalProperties: s.json() },
  );
