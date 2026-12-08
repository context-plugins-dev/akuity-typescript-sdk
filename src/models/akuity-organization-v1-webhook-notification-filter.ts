import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1WebhookNotificationFilter = {
  argocdClusterNames?: string[];
  argocdInstanceNames?: string[];
  events?: string[];
  filterArgocdClusterNames?: boolean;
  filterArgocdInstanceNames?: boolean;
  filterKargoAgentNames?: boolean;
  filterKargoInstanceNames?: boolean;
  kargoAgentNames?: string[];
  kargoInstanceNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WebhookNotificationFilterSchema: Schema<AkuityOrganizationV1WebhookNotificationFilter> =
  s.object<AkuityOrganizationV1WebhookNotificationFilter>(
    {
      argocdClusterNames: s.optional(s.array(s.string())),
      argocdInstanceNames: s.optional(s.array(s.string())),
      events: s.optional(s.array(s.string())),
      filterArgocdClusterNames: s.optional(s.boolean()),
      filterArgocdInstanceNames: s.optional(s.boolean()),
      filterKargoAgentNames: s.optional(s.boolean()),
      filterKargoInstanceNames: s.optional(s.boolean()),
      kargoAgentNames: s.optional(s.array(s.string())),
      kargoInstanceNames: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
