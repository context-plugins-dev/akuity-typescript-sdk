import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentSizeSchema,
  type AkuityKargoV1KargoAgentSize,
} from "./akuity-kargo-v1-kargo-agent-size.js";

export type AkuityKargoV1KargoAgentData = {
  akuityManaged?: boolean;
  allowedJobSa?: string[];
  annotations?: Record<string, string>;
  argocdNamespace?: string;
  autoUpgradeDisabled?: boolean;
  kustomization?: Record<string, unknown>;
  labels?: Record<string, string>;
  maintenanceMode?: boolean;
  maintenanceModeExpiry?: Date;
  namespace?: string;
  remoteArgocd?: string;
  selfManagedArgocdUrl?: string;
  size?: AkuityKargoV1KargoAgentSize;
  targetVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoAgentDataSchema: Schema<AkuityKargoV1KargoAgentData> =
  s.object<AkuityKargoV1KargoAgentData>(
    {
      akuityManaged: s.optional(s.boolean()),
      allowedJobSa: s.optional(s.array(s.string())),
      annotations: s.optional(s.record(s.string(), s.string())),
      argocdNamespace: s.optional(s.string()),
      autoUpgradeDisabled: s.optional(s.boolean()),
      kustomization: s.optional(s.record(s.string(), s.unknown())),
      labels: s.optional(s.record(s.string(), s.string())),
      maintenanceMode: s.optional(s.boolean()),
      maintenanceModeExpiry: s.optional(s.dateTime()),
      namespace: s.optional(s.string()),
      remoteArgocd: s.optional(s.string()),
      selfManagedArgocdUrl: s.optional(s.string()),
      size: s.optional(s.lazy(() => akuityKargoV1KargoAgentSizeSchema)),
      targetVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
