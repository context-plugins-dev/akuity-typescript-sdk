import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1InstanceAccountCapabilitiesSchema,
  type AkuityArgocdV1InstanceAccountCapabilities,
} from "./akuity-argocd-v1-instance-account-capabilities.js";

export type AkuityArgocdV1UpsertInstanceAccountRequest = {
  capabilities?: AkuityArgocdV1InstanceAccountCapabilities;
  disabled?: boolean;
  instanceId?: string;
  name?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpsertInstanceAccountRequestSchema: Schema<AkuityArgocdV1UpsertInstanceAccountRequest> =
  s.object<AkuityArgocdV1UpsertInstanceAccountRequest>(
    {
      capabilities: s.optional(s.lazy(() => akuityArgocdV1InstanceAccountCapabilitiesSchema)),
      disabled: s.optional(s.boolean()),
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
