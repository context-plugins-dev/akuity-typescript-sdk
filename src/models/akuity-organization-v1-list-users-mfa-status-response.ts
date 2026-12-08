import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1UserMfaStatusSchema,
  type AkuityOrganizationV1UserMfaStatus,
} from "./akuity-organization-v1-user-mfa-status.js";

export type AkuityOrganizationV1ListUsersMfaStatusResponse = {
  userMfaStatus?: AkuityOrganizationV1UserMfaStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListUsersMfaStatusResponseSchema: Schema<AkuityOrganizationV1ListUsersMfaStatusResponse> =
  s.object<AkuityOrganizationV1ListUsersMfaStatusResponse>(
    {
      userMfaStatus: s.optional(s.array(s.lazy(() => akuityOrganizationV1UserMfaStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
