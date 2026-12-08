import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1RepositorySchema,
  type AkuityArgocdV1Repository,
} from "./akuity-argocd-v1-repository.js";

export type AkuityArgocdV1CreateInstanceRepoResponse = {
  repo?: AkuityArgocdV1Repository;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CreateInstanceRepoResponseSchema: Schema<AkuityArgocdV1CreateInstanceRepoResponse> =
  s.object<AkuityArgocdV1CreateInstanceRepoResponse>(
    {
      repo: s.optional(s.lazy(() => akuityArgocdV1RepositorySchema)),
    },
    { additionalProperties: s.json() },
  );
