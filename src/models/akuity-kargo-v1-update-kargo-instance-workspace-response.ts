import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoInstanceSchema,
  type AkuityKargoV1KargoInstance,
} from "./akuity-kargo-v1-kargo-instance.js";

export type AkuityKargoV1UpdateKargoInstanceWorkspaceResponse = {
  instance?: AkuityKargoV1KargoInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1UpdateKargoInstanceWorkspaceResponseSchema: Schema<AkuityKargoV1UpdateKargoInstanceWorkspaceResponse> =
  s.object<AkuityKargoV1UpdateKargoInstanceWorkspaceResponse>(
    {
      instance: s.optional(s.lazy(() => akuityKargoV1KargoInstanceSchema)),
    },
    { additionalProperties: s.json() },
  );
