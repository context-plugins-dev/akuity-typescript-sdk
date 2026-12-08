import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ArgoCdAlertConfig = {
  message?: string;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdAlertConfigSchema: Schema<AkuityArgocdV1ArgoCdAlertConfig> =
  s.object<AkuityArgocdV1ArgoCdAlertConfig>(
    {
      message: s.optional(s.string()),
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
