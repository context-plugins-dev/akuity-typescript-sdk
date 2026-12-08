import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdKustomizeSettings = {
  buildOptions?: string;
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdKustomizeSettingsSchema: Schema<AkuityArgocdV1ArgoCdKustomizeSettings> =
  s.object<AkuityArgocdV1ArgoCdKustomizeSettings>(
    {
      buildOptions: s.optional(s.string()),
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
