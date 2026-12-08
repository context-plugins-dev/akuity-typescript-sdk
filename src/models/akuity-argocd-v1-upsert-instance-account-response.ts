import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1InstanceAccountSchema,
  type AkuityArgocdV1InstanceAccount,
} from "./akuity-argocd-v1-instance-account.js";

export type AkuityArgocdV1UpsertInstanceAccountResponse = {
  account?: AkuityArgocdV1InstanceAccount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpsertInstanceAccountResponseSchema: Schema<AkuityArgocdV1UpsertInstanceAccountResponse> =
  s.object<AkuityArgocdV1UpsertInstanceAccountResponse>(
    {
      account: s.optional(s.lazy(() => akuityArgocdV1InstanceAccountSchema)),
    },
    { additionalProperties: s.json() },
  );
