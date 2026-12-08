import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueFieldSchema,
  type AkuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueField,
} from "./akuity-argocd-v1-patch-instance-image-updater-secret-request-value-field.js";

export type AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest = {
  id?: string;
  organizationId?: string;
  secret?: Record<string, AkuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueField>;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceImageUpdaterSecretRequestSchema: Schema<AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest> =
  s.object<AkuityArgocdV1PatchInstanceImageUpdaterSecretRequest>(
    {
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      secret: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1PatchInstanceImageUpdaterSecretRequestValueFieldSchema),
        ),
      ),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
