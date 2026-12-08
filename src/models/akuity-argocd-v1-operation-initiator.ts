import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1OperationInitiator = {
  automated?: boolean;
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1OperationInitiatorSchema: Schema<AkuityArgocdV1OperationInitiator> =
  s.object<AkuityArgocdV1OperationInitiator>(
    {
      automated: s.optional(s.boolean()),
      username: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
