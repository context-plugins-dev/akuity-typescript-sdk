import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1PatchInstanceNotificationSecretRequestValueField = {
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceNotificationSecretRequestValueFieldSchema: Schema<AkuityArgocdV1PatchInstanceNotificationSecretRequestValueField> =
  s.object<AkuityArgocdV1PatchInstanceNotificationSecretRequestValueField>(
    {
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
