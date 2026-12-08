import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoPredefinedAccountClaimValueSchema,
  type AkuityKargoV1KargoPredefinedAccountClaimValue,
} from "./akuity-kargo-v1-kargo-predefined-account-claim-value.js";

export type AkuityKargoV1KargoPredefinedAccountData = {
  claims?: Record<string, AkuityKargoV1KargoPredefinedAccountClaimValue>;
  email?: string[];
  groups?: string[];
  sub?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoPredefinedAccountDataSchema: Schema<AkuityKargoV1KargoPredefinedAccountData> =
  s.object<AkuityKargoV1KargoPredefinedAccountData>(
    {
      claims: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityKargoV1KargoPredefinedAccountClaimValueSchema),
        ),
      ),
      email: s.optional(s.array(s.string())),
      groups: s.optional(s.array(s.string())),
      sub: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
