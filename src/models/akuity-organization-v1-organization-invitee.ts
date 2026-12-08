import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1InviteMembersInfoSchema,
  type AkuityOrganizationV1InviteMembersInfo,
} from "./akuity-organization-v1-invite-members-info.js";

export type AkuityOrganizationV1OrganizationInvitee = {
  email?: string;
  id?: string;
  info?: AkuityOrganizationV1InviteMembersInfo;
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OrganizationInviteeSchema: Schema<AkuityOrganizationV1OrganizationInvitee> =
  s.object<AkuityOrganizationV1OrganizationInvitee>(
    {
      email: s.optional(s.string()),
      id: s.optional(s.string()),
      info: s.optional(s.lazy(() => akuityOrganizationV1InviteMembersInfoSchema)),
      role: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
