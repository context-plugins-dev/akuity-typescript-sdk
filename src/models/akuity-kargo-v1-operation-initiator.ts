import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1OperationInitiator = {
  automated?: boolean;
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1OperationInitiatorSchema: Schema<AkuityKargoV1OperationInitiator> =
  s.object<AkuityKargoV1OperationInitiator>(
    {
      automated: s.optional(s.boolean()),
      username: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
