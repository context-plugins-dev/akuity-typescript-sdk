import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1InstanceSchema, type AkuityArgocdV1Instance } from "./akuity-argocd-v1-instance.js";

export type AkuityArgocdV1UpdateInstanceRequest = {
  id?: string;
  instance?: AkuityArgocdV1Instance;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceRequestSchema: Schema<AkuityArgocdV1UpdateInstanceRequest> =
  s.object<AkuityArgocdV1UpdateInstanceRequest>(
    {
      id: s.optional(s.string()),
      instance: s.optional(s.lazy(() => akuityArgocdV1InstanceSchema)),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
