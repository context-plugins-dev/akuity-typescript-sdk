import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdResourceSettings = {
  compareOptions?: string;
  exclusions?: string;
  inclusions?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdResourceSettingsSchema: Schema<AkuityArgocdV1ArgoCdResourceSettings> =
  s.object<AkuityArgocdV1ArgoCdResourceSettings>(
    {
      compareOptions: s.optional(s.string()),
      exclusions: s.optional(s.string()),
      inclusions: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
