import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ManagedSecretSchema,
  type AkuityArgocdV1ManagedSecret,
} from "./akuity-argocd-v1-managed-secret.js";

export type AkuityArgocdV1UpdateManagedSecretRequest = {
  instanceId?: string;
  managedSecret?: AkuityArgocdV1ManagedSecret;
  managedSecretData?: Record<string, string>;
  name?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateManagedSecretRequestSchema: Schema<AkuityArgocdV1UpdateManagedSecretRequest> =
  s.object<AkuityArgocdV1UpdateManagedSecretRequest>(
    {
      instanceId: s.optional(s.string()),
      managedSecret: s.optional(s.lazy(() => akuityArgocdV1ManagedSecretSchema)),
      managedSecretData: s.optional(s.record(s.string(), s.string())),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
