import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1RepoSpecSchema, type AkuityArgocdV1RepoSpec } from "./akuity-argocd-v1-repo-spec.js";

export type AkuityArgocdV1CreateInstanceAddonRepoRequest = {
  instanceId?: string;
  organizationId?: string;
  spec?: AkuityArgocdV1RepoSpec;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CreateInstanceAddonRepoRequestSchema: Schema<AkuityArgocdV1CreateInstanceAddonRepoRequest> =
  s.object<AkuityArgocdV1CreateInstanceAddonRepoRequest>(
    {
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      spec: s.optional(s.lazy(() => akuityArgocdV1RepoSpecSchema)),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
