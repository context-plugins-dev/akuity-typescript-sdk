import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceSchema,
  type AkuityOrganizationV1Workspace,
} from "./akuity-organization-v1-workspace.js";

export type AkuityOrganizationV1CreateWorkspaceResponse = {
  workspace?: AkuityOrganizationV1Workspace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateWorkspaceResponseSchema: Schema<AkuityOrganizationV1CreateWorkspaceResponse> =
  s.object<AkuityOrganizationV1CreateWorkspaceResponse>(
    {
      workspace: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceSchema)),
    },
    { additionalProperties: s.json() },
  );
