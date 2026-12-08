import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentDataSchema,
  type AkuityKargoV1KargoAgentData,
} from "./akuity-kargo-v1-kargo-agent-data.js";
import {
  akuityKargoV1KargoAgentStateSchema,
  type AkuityKargoV1KargoAgentState,
} from "./akuity-kargo-v1-kargo-agent-state.js";
import {
  akuityTypesStatusHealthV1StatusSchema,
  type AkuityTypesStatusHealthV1Status,
} from "./akuity-types-status-health-v1-status.js";
import {
  akuityTypesStatusReconciliationV1StatusSchema,
  type AkuityTypesStatusReconciliationV1Status,
} from "./akuity-types-status-reconciliation-v1-status.js";

export type AkuityKargoV1KargoAgent = {
  agentState?: AkuityKargoV1KargoAgentState;
  data?: AkuityKargoV1KargoAgentData;
  deleteTime?: Date;
  description?: string;
  healthStatus?: AkuityTypesStatusHealthV1Status;
  id?: string;
  name?: string;
  namespace?: string;
  observedGeneration?: string;
  readonlySettingsChangedGeneration?: string;
  reconciliationStatus?: AkuityTypesStatusReconciliationV1Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoAgentSchema: Schema<AkuityKargoV1KargoAgent> =
  s.object<AkuityKargoV1KargoAgent>(
    {
      agentState: s.optional(s.lazy(() => akuityKargoV1KargoAgentStateSchema)),
      data: s.optional(s.lazy(() => akuityKargoV1KargoAgentDataSchema)),
      deleteTime: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      healthStatus: s.optional(s.lazy(() => akuityTypesStatusHealthV1StatusSchema)),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      observedGeneration: s.optional(s.string()),
      readonlySettingsChangedGeneration: s.optional(s.string()),
      reconciliationStatus: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1StatusSchema)),
    },
    { additionalProperties: s.json() },
  );
