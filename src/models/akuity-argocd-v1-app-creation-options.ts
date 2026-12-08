import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1OnConflictActionSchema,
  type AkuityArgocdV1OnConflictAction,
} from "./akuity-argocd-v1-on-conflict-action.js";

export type AkuityArgocdV1AppCreationOptions = {
  onConflict?: AkuityArgocdV1OnConflictAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppCreationOptionsSchema: Schema<AkuityArgocdV1AppCreationOptions> =
  s.object<AkuityArgocdV1AppCreationOptions>(
    {
      onConflict: s.optional(s.lazy(() => akuityArgocdV1OnConflictActionSchema)),
    },
    { additionalProperties: s.json() },
  );
