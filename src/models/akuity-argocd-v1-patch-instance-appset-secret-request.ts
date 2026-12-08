import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1PatchInstanceAppsetSecretRequestValueFieldSchema,
  type AkuityArgocdV1PatchInstanceAppsetSecretRequestValueField,
} from "./akuity-argocd-v1-patch-instance-appset-secret-request-value-field.js";

export type AkuityArgocdV1PatchInstanceAppsetSecretRequest = {
  id?: string;
  organizationId?: string;
  secret?: Record<string, AkuityArgocdV1PatchInstanceAppsetSecretRequestValueField>;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceAppsetSecretRequestSchema: Schema<AkuityArgocdV1PatchInstanceAppsetSecretRequest> =
  s.object<AkuityArgocdV1PatchInstanceAppsetSecretRequest>(
    {
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      secret: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1PatchInstanceAppsetSecretRequestValueFieldSchema),
        ),
      ),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
