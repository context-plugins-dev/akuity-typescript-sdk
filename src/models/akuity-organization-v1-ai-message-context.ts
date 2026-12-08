import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ArgoCdAppContextSchema,
  type AkuityOrganizationV1ArgoCdAppContext,
} from "./akuity-organization-v1-argo-cd-app-context.js";
import {
  akuityOrganizationV1ArgoCdClusterContextSchema,
  type AkuityOrganizationV1ArgoCdClusterContext,
} from "./akuity-organization-v1-argo-cd-cluster-context.js";
import {
  akuityOrganizationV1ArgoCdInstanceContextSchema,
  type AkuityOrganizationV1ArgoCdInstanceContext,
} from "./akuity-organization-v1-argo-cd-instance-context.js";
import {
  akuityOrganizationV1K8SNamespaceContextSchema,
  type AkuityOrganizationV1K8SNamespaceContext,
} from "./akuity-organization-v1-k8-snamespace-context.js";
import {
  akuityOrganizationV1KargoProjectContextSchema,
  type AkuityOrganizationV1KargoProjectContext,
} from "./akuity-organization-v1-kargo-project-context.js";

export type AkuityOrganizationV1AiMessageContext = {
  argoCdApp?: AkuityOrganizationV1ArgoCdAppContext;
  argoCdCluster?: AkuityOrganizationV1ArgoCdClusterContext;
  argoCdInstance?: AkuityOrganizationV1ArgoCdInstanceContext;
  k8SNamespace?: AkuityOrganizationV1K8SNamespaceContext;
  kargoProject?: AkuityOrganizationV1KargoProjectContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiMessageContextSchema: Schema<AkuityOrganizationV1AiMessageContext> =
  s.object<AkuityOrganizationV1AiMessageContext>(
    {
      argoCdApp: s.optional(s.lazy(() => akuityOrganizationV1ArgoCdAppContextSchema)),
      argoCdCluster: s.optional(s.lazy(() => akuityOrganizationV1ArgoCdClusterContextSchema)),
      argoCdInstance: s.optional(s.lazy(() => akuityOrganizationV1ArgoCdInstanceContextSchema)),
      k8SNamespace: s.optional(s.lazy(() => akuityOrganizationV1K8SNamespaceContextSchema)),
      kargoProject: s.optional(s.lazy(() => akuityOrganizationV1KargoProjectContextSchema)),
      _keysMap: {
        k8SNamespace: "k8sNamespace",
      },
    },
    { additionalProperties: s.json() },
  );
