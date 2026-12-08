import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ObjectFilterSchema,
  type AkuityOrganizationV1ObjectFilter,
} from "./akuity-organization-v1-object-filter.js";

export type AkuityOrganizationV1AuditFilters = {
  action?: string[];
  actorId?: string[];
  actorType?: string[];
  addonMarketplaceInstall?: AkuityOrganizationV1ObjectFilter;
  addonRepos?: AkuityOrganizationV1ObjectFilter;
  addons?: AkuityOrganizationV1ObjectFilter;
  apiKeys?: AkuityOrganizationV1ObjectFilter;
  argocdApplication?: AkuityOrganizationV1ObjectFilter;
  argocdCluster?: AkuityOrganizationV1ObjectFilter;
  argocdInstance?: AkuityOrganizationV1ObjectFilter;
  argocdProject?: AkuityOrganizationV1ObjectFilter;
  customRoles?: AkuityOrganizationV1ObjectFilter;
  endTime?: string;
  k8SResource?: AkuityOrganizationV1ObjectFilter;
  kargoAgent?: AkuityOrganizationV1ObjectFilter;
  kargoFreight?: AkuityOrganizationV1ObjectFilter;
  kargoInstance?: AkuityOrganizationV1ObjectFilter;
  kargoPromotion?: AkuityOrganizationV1ObjectFilter;
  limit?: number;
  member?: AkuityOrganizationV1ObjectFilter;
  notificationCfg?: AkuityOrganizationV1ObjectFilter;
  offset?: number;
  organization?: AkuityOrganizationV1ObjectFilter;
  organizationInvite?: AkuityOrganizationV1ObjectFilter;
  startTime?: string;
  workspace?: AkuityOrganizationV1ObjectFilter;
  workspaceMember?: AkuityOrganizationV1ObjectFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditFiltersSchema: Schema<AkuityOrganizationV1AuditFilters> =
  s.object<AkuityOrganizationV1AuditFilters>(
    {
      action: s.optional(s.array(s.string())),
      actorId: s.optional(s.array(s.string())),
      actorType: s.optional(s.array(s.string())),
      addonMarketplaceInstall: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      addonRepos: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      addons: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      apiKeys: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      argocdApplication: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      argocdCluster: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      argocdInstance: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      argocdProject: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      customRoles: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      endTime: s.optional(s.string()),
      k8SResource: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      kargoAgent: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      kargoFreight: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      kargoInstance: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      kargoPromotion: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      limit: s.optional(s.int()),
      member: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      notificationCfg: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      offset: s.optional(s.int()),
      organization: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      organizationInvite: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      startTime: s.optional(s.string()),
      workspace: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      workspaceMember: s.optional(s.lazy(() => akuityOrganizationV1ObjectFilterSchema)),
      _keysMap: {
        k8SResource: "k8sResource",
      },
    },
    { additionalProperties: s.json() },
  );
