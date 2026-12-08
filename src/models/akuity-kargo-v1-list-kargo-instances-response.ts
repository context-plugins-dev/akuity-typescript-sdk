import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoInstanceSchema,
  type AkuityKargoV1KargoInstance,
} from "./akuity-kargo-v1-kargo-instance.js";

export type AkuityKargoV1ListKargoInstancesResponse = {
  instances?: AkuityKargoV1KargoInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1ListKargoInstancesResponseSchema: Schema<AkuityKargoV1ListKargoInstancesResponse> =
  s.object<AkuityKargoV1ListKargoInstancesResponse>(
    {
      instances: s.optional(s.array(s.lazy(() => akuityKargoV1KargoInstanceSchema))),
    },
    { additionalProperties: s.json() },
  );
