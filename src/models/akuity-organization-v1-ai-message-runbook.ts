import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AiMessageRunbook = {
  instanceId?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiMessageRunbookSchema: Schema<AkuityOrganizationV1AiMessageRunbook> =
  s.object<AkuityOrganizationV1AiMessageRunbook>(
    {
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
