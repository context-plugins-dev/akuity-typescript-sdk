import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1EmailNotificationDeliveryMetadata = {
  attemptTime?: Date;
  error?: string;
  targetEmailAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1EmailNotificationDeliveryMetadataSchema: Schema<AkuityOrganizationV1EmailNotificationDeliveryMetadata> =
  s.object<AkuityOrganizationV1EmailNotificationDeliveryMetadata>(
    {
      attemptTime: s.optional(s.dateTime()),
      error: s.optional(s.string()),
      targetEmailAddress: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
