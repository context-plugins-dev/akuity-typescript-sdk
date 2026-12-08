import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1PatchInstanceSecretRequestValueField = {
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceSecretRequestValueFieldSchema: Schema<AkuityArgocdV1PatchInstanceSecretRequestValueField> =
  s.object<AkuityArgocdV1PatchInstanceSecretRequestValueField>(
    {
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
