import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ManagedSecretSchema,
  type AkuityArgocdV1ManagedSecret,
} from "./akuity-argocd-v1-managed-secret.js";

export type AkuityArgocdV1ListInstanceManagedSecretsResponse = {
  managedSecrets?: AkuityArgocdV1ManagedSecret[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstanceManagedSecretsResponseSchema: Schema<AkuityArgocdV1ListInstanceManagedSecretsResponse> =
  s.object<AkuityArgocdV1ListInstanceManagedSecretsResponse>(
    {
      managedSecrets: s.optional(s.array(s.lazy(() => akuityArgocdV1ManagedSecretSchema))),
    },
    { additionalProperties: s.json() },
  );
