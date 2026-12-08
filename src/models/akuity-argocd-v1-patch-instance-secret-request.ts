import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1PatchInstanceSecretRequestValueFieldSchema,
  type AkuityArgocdV1PatchInstanceSecretRequestValueField,
} from "./akuity-argocd-v1-patch-instance-secret-request-value-field.js";

export type AkuityArgocdV1PatchInstanceSecretRequest = {
  id?: string;
  organizationId?: string;
  secret?: Record<string, AkuityArgocdV1PatchInstanceSecretRequestValueField>;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchInstanceSecretRequestSchema: Schema<AkuityArgocdV1PatchInstanceSecretRequest> =
  s.object<AkuityArgocdV1PatchInstanceSecretRequest>(
    {
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      secret: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1PatchInstanceSecretRequestValueFieldSchema),
        ),
      ),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
