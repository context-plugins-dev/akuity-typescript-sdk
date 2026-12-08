import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1InstanceAccountSchema,
  type AkuityArgocdV1InstanceAccount,
} from "./akuity-argocd-v1-instance-account.js";

export type AkuityArgocdV1ListInstanceAccountsResponse = {
  accounts?: AkuityArgocdV1InstanceAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstanceAccountsResponseSchema: Schema<AkuityArgocdV1ListInstanceAccountsResponse> =
  s.object<AkuityArgocdV1ListInstanceAccountsResponse>(
    {
      accounts: s.optional(s.array(s.lazy(() => akuityArgocdV1InstanceAccountSchema))),
    },
    { additionalProperties: s.json() },
  );
