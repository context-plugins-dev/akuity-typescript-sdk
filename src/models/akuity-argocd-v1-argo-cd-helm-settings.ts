import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdHelmSettings = {
  enabled?: boolean;
  valueFileSchemas?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdHelmSettingsSchema: Schema<AkuityArgocdV1ArgoCdHelmSettings> =
  s.object<AkuityArgocdV1ArgoCdHelmSettings>(
    {
      enabled: s.optional(s.boolean()),
      valueFileSchemas: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
