import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1ExportKargoInstanceResponse = {
  agents?: Record<string, unknown>[];
  analysisTemplates?: Record<string, unknown>[];
  clusterMessageChannels?: Record<string, unknown>[];
  clusterPromotionTasks?: Record<string, unknown>[];
  configmaps?: Record<string, unknown>[];
  eventRouters?: Record<string, unknown>[];
  kargo?: Record<string, unknown>;
  kargoConfigmap?: Record<string, unknown>;
  messageChannels?: Record<string, unknown>[];
  projectConfigs?: Record<string, unknown>[];
  projects?: Record<string, unknown>[];
  promotionTasks?: Record<string, unknown>[];
  roleBindings?: Record<string, unknown>[];
  roles?: Record<string, unknown>[];
  serviceAccounts?: Record<string, unknown>[];
  stages?: Record<string, unknown>[];
  warehouses?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1ExportKargoInstanceResponseSchema: Schema<AkuityKargoV1ExportKargoInstanceResponse> =
  s.object<AkuityKargoV1ExportKargoInstanceResponse>(
    {
      agents: s.optional(s.array(s.record(s.string(), s.unknown()))),
      analysisTemplates: s.optional(s.array(s.record(s.string(), s.unknown()))),
      clusterMessageChannels: s.optional(s.array(s.record(s.string(), s.unknown()))),
      clusterPromotionTasks: s.optional(s.array(s.record(s.string(), s.unknown()))),
      configmaps: s.optional(s.array(s.record(s.string(), s.unknown()))),
      eventRouters: s.optional(s.array(s.record(s.string(), s.unknown()))),
      kargo: s.optional(s.record(s.string(), s.unknown())),
      kargoConfigmap: s.optional(s.record(s.string(), s.unknown())),
      messageChannels: s.optional(s.array(s.record(s.string(), s.unknown()))),
      projectConfigs: s.optional(s.array(s.record(s.string(), s.unknown()))),
      projects: s.optional(s.array(s.record(s.string(), s.unknown()))),
      promotionTasks: s.optional(s.array(s.record(s.string(), s.unknown()))),
      roleBindings: s.optional(s.array(s.record(s.string(), s.unknown()))),
      roles: s.optional(s.array(s.record(s.string(), s.unknown()))),
      serviceAccounts: s.optional(s.array(s.record(s.string(), s.unknown()))),
      stages: s.optional(s.array(s.record(s.string(), s.unknown()))),
      warehouses: s.optional(s.array(s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
