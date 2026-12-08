import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1PatchInstanceNotificationSecretRequestValueFieldSchema,
  type AkuityArgocdV1PatchInstanceNotificationSecretRequestValueField,
} from "./akuity-argocd-v1-patch-instance-notification-secret-request-value-field.js";

export type AkuityArgocdV1PatchInstanceNotificationSecretRequest = {
  id?: string;
  organizationId?: string;
  secret?: Record<string, AkuityArgocdV1PatchInstanceNotificationSecretRequestValueField>;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceNotificationSecretRequestSchema: Schema<AkuityArgocdV1PatchInstanceNotificationSecretRequest> =
  s.object<AkuityArgocdV1PatchInstanceNotificationSecretRequest>(
    {
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      secret: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1PatchInstanceNotificationSecretRequestValueFieldSchema),
        ),
      ),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
