import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoInstanceSchema,
  type AkuityKargoV1KargoInstance,
} from "./akuity-kargo-v1-kargo-instance.js";

export type AkuityKargoV1PatchKargoInstanceResponse = {
  instance?: AkuityKargoV1KargoInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1PatchKargoInstanceResponseSchema: Schema<AkuityKargoV1PatchKargoInstanceResponse> =
  s.object<AkuityKargoV1PatchKargoInstanceResponse>(
    {
      instance: s.optional(s.lazy(() => akuityKargoV1KargoInstanceSchema)),
    },
    { additionalProperties: s.json() },
  );
