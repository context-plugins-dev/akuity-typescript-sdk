import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceArgoCdInstanceSchema,
  type AkuityOrganizationV1WorkspaceArgoCdInstance,
} from "./akuity-organization-v1-workspace-argo-cd-instance.js";
import {
  akuityOrganizationV1WorkspaceKargoInstanceSchema,
  type AkuityOrganizationV1WorkspaceKargoInstance,
} from "./akuity-organization-v1-workspace-kargo-instance.js";

export type AkuityOrganizationV1Workspace = {
  argocdInstances?: AkuityOrganizationV1WorkspaceArgoCdInstance[];
  createTime?: Date;
  description?: string;
  id?: string;
  isDefault?: boolean;
  kargoInstances?: AkuityOrganizationV1WorkspaceKargoInstance[];
  name?: string;
  teamMemberCount?: number;
  userMemberCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WorkspaceSchema: Schema<AkuityOrganizationV1Workspace> =
  s.object<AkuityOrganizationV1Workspace>(
    {
      argocdInstances: s.optional(s.array(s.lazy(() => akuityOrganizationV1WorkspaceArgoCdInstanceSchema))),
      createTime: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
      kargoInstances: s.optional(s.array(s.lazy(() => akuityOrganizationV1WorkspaceKargoInstanceSchema))),
      name: s.optional(s.string()),
      teamMemberCount: s.optional(s.int()),
      userMemberCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
