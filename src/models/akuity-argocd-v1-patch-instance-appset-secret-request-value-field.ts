import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1PatchInstanceAppsetSecretRequestValueField = {
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceAppsetSecretRequestValueFieldSchema: Schema<AkuityArgocdV1PatchInstanceAppsetSecretRequestValueField> =
  s.object<AkuityArgocdV1PatchInstanceAppsetSecretRequestValueField>(
    {
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
