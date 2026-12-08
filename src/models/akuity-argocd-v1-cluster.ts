import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AgentStateSchema,
  type AkuityArgocdV1AgentState,
} from "./akuity-argocd-v1-agent-state.js";
import {
  akuityArgocdV1ClusterDataSchema,
  type AkuityArgocdV1ClusterData,
} from "./akuity-argocd-v1-cluster-data.js";
import {
  akuityArgocdV1ClusterKubernetesStatusSchema,
  type AkuityArgocdV1ClusterKubernetesStatus,
} from "./akuity-argocd-v1-cluster-kubernetes-status.js";
import {
  akuityTypesStatusHealthV1StatusSchema,
  type AkuityTypesStatusHealthV1Status,
} from "./akuity-types-status-health-v1-status.js";
import {
  akuityTypesStatusReconciliationV1StatusSchema,
  type AkuityTypesStatusReconciliationV1Status,
} from "./akuity-types-status-reconciliation-v1-status.js";

export type AkuityArgocdV1Cluster = {
  agentState?: AkuityArgocdV1AgentState;
  credentialRotationAllowed?: boolean;
  data?: AkuityArgocdV1ClusterData;
  deleteTime?: Date;
  description?: string;
  healthStatus?: AkuityTypesStatusHealthV1Status;
  id?: string;
  k8SStatus?: AkuityArgocdV1ClusterKubernetesStatus;
  name?: string;
  namespace?: string;
  namespaceScoped?: boolean;
  observedGeneration?: string;
  readonlySettingsChangedGeneration?: string;
  reconciliationStatus?: AkuityTypesStatusReconciliationV1Status;
  supportAccessUntil?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterSchema: Schema<AkuityArgocdV1Cluster> = s.object<AkuityArgocdV1Cluster>(
  {
    agentState: s.optional(s.lazy(() => akuityArgocdV1AgentStateSchema)),
    credentialRotationAllowed: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => akuityArgocdV1ClusterDataSchema)),
    deleteTime: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    healthStatus: s.optional(s.lazy(() => akuityTypesStatusHealthV1StatusSchema)),
    id: s.optional(s.string()),
    k8SStatus: s.optional(s.lazy(() => akuityArgocdV1ClusterKubernetesStatusSchema)),
    name: s.optional(s.string()),
    namespace: s.optional(s.string()),
    namespaceScoped: s.optional(s.boolean()),
    observedGeneration: s.optional(s.string()),
    readonlySettingsChangedGeneration: s.optional(s.string()),
    reconciliationStatus: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1StatusSchema)),
    supportAccessUntil: s.optional(s.dateTime()),
    _keysMap: {
      k8SStatus: "k8sStatus",
    },
  },
  { additionalProperties: s.json() },
);
