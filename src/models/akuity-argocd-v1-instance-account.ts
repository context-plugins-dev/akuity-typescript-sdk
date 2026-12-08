import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1InstanceAccountCapabilitiesSchema,
  type AkuityArgocdV1InstanceAccountCapabilities,
} from "./akuity-argocd-v1-instance-account-capabilities.js";

export type AkuityArgocdV1InstanceAccount = {
  capabilities?: AkuityArgocdV1InstanceAccountCapabilities;
  disabled?: boolean;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1InstanceAccountSchema: Schema<AkuityArgocdV1InstanceAccount> =
  s.object<AkuityArgocdV1InstanceAccount>(
    {
      capabilities: s.optional(s.lazy(() => akuityArgocdV1InstanceAccountCapabilitiesSchema)),
      disabled: s.optional(s.boolean()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
