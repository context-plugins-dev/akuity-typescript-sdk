import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1RepositorySchema,
  type AkuityArgocdV1Repository,
} from "./akuity-argocd-v1-repository.js";

export type AkuityArgocdV1ListInstanceReposResponse = {
  repos?: AkuityArgocdV1Repository[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstanceReposResponseSchema: Schema<AkuityArgocdV1ListInstanceReposResponse> =
  s.object<AkuityArgocdV1ListInstanceReposResponse>(
    {
      repos: s.optional(s.array(s.lazy(() => akuityArgocdV1RepositorySchema))),
    },
    { additionalProperties: s.json() },
  );
