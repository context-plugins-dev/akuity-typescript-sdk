import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueField = {
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueFieldSchema: Schema<AkuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueField> =
  s.object<AkuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueField>(
    {
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
