import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1RepoSpecSchema, type AkuityArgocdV1RepoSpec } from "./akuity-argocd-v1-repo-spec.js";
import {
  akuityArgocdV1RepoStatusSchema,
  type AkuityArgocdV1RepoStatus,
} from "./akuity-argocd-v1-repo-status.js";

export type AkuityArgocdV1AddonRepo = {
  deleteTime?: Date;
  generation?: number;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  spec?: AkuityArgocdV1RepoSpec;
  status?: AkuityArgocdV1RepoStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonRepoSchema: Schema<AkuityArgocdV1AddonRepo> =
  s.object<AkuityArgocdV1AddonRepo>(
    {
      deleteTime: s.optional(s.dateTime()),
      generation: s.optional(s.int()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      spec: s.optional(s.lazy(() => akuityArgocdV1RepoSpecSchema)),
      status: s.optional(s.lazy(() => akuityArgocdV1RepoStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
