import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiToolPolicyActionTypeSchema,
  type AkuityOrganizationV1AiToolPolicyActionType,
} from "./akuity-organization-v1-ai-tool-policy-action-type.js";

export type AkuityOrganizationV1AiToolPolicyTarget = {
  actionArgs?: string;
  actionName?: string;
  actionType?: AkuityOrganizationV1AiToolPolicyActionType;
  argocdApplications?: string[];
  clusters?: string[];
  k8SNamespaces?: string[];
  kargoProjects?: string[];
  runbooks?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiToolPolicyTargetSchema: Schema<AkuityOrganizationV1AiToolPolicyTarget> =
  s.object<AkuityOrganizationV1AiToolPolicyTarget>(
    {
      actionArgs: s.optional(s.string()),
      actionName: s.optional(s.string()),
      actionType: s.optional(s.lazy(() => akuityOrganizationV1AiToolPolicyActionTypeSchema)),
      argocdApplications: s.optional(s.array(s.string())),
      clusters: s.optional(s.array(s.string())),
      k8SNamespaces: s.optional(s.array(s.string())),
      kargoProjects: s.optional(s.array(s.string())),
      runbooks: s.optional(s.array(s.string())),
      _keysMap: {
        k8SNamespaces: "k8sNamespaces",
      },
    },
    { additionalProperties: s.json() },
  );
