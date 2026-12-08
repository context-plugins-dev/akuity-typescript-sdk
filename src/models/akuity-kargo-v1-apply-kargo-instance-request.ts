import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1PruneResourceTypeSchema,
  type AkuityKargoV1PruneResourceType,
} from "./akuity-kargo-v1-prune-resource-type.js";
import { akuityTypesIdV1TypeSchema, type AkuityTypesIdV1Type } from "./akuity-types-id-v1-type.js";

export type AkuityKargoV1ApplyKargoInstanceRequest = {
  agents?: Record<string, unknown>[];
  analysisTemplates?: Record<string, unknown>[];
  clusterMessageChannels?: Record<string, unknown>[];
  clusterPromotionTasks?: Record<string, unknown>[];
  configmaps?: Record<string, unknown>[];
  eventRouters?: Record<string, unknown>[];
  id?: string;
  idType?: AkuityTypesIdV1Type;
  kargo?: Record<string, unknown>;
  kargoConfigmap?: Record<string, unknown>;
  kargoSecret?: Record<string, unknown>;
  messageChannels?: Record<string, unknown>[];
  organizationId?: string;
  projectConfigs?: Record<string, unknown>[];
  projects?: Record<string, unknown>[];
  promotionTasks?: Record<string, unknown>[];
  pruneResourceTypes?: AkuityKargoV1PruneResourceType[];
  repoCredentials?: Record<string, unknown>[];
  roleBindings?: Record<string, unknown>[];
  roles?: Record<string, unknown>[];
  serviceAccounts?: Record<string, unknown>[];
  stages?: Record<string, unknown>[];
  warehouses?: Record<string, unknown>[];
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1ApplyKargoInstanceRequestSchema: Schema<AkuityKargoV1ApplyKargoInstanceRequest> =
  s.object<AkuityKargoV1ApplyKargoInstanceRequest>(
    {
      agents: s.optional(s.array(s.record(s.string(), s.unknown()))),
      analysisTemplates: s.optional(s.array(s.record(s.string(), s.unknown()))),
      clusterMessageChannels: s.optional(s.array(s.record(s.string(), s.unknown()))),
      clusterPromotionTasks: s.optional(s.array(s.record(s.string(), s.unknown()))),
      configmaps: s.optional(s.array(s.record(s.string(), s.unknown()))),
      eventRouters: s.optional(s.array(s.record(s.string(), s.unknown()))),
      id: s.optional(s.string()),
      idType: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
      kargo: s.optional(s.record(s.string(), s.unknown())),
      kargoConfigmap: s.optional(s.record(s.string(), s.unknown())),
      kargoSecret: s.optional(s.record(s.string(), s.unknown())),
      messageChannels: s.optional(s.array(s.record(s.string(), s.unknown()))),
      organizationId: s.optional(s.string()),
      projectConfigs: s.optional(s.array(s.record(s.string(), s.unknown()))),
      projects: s.optional(s.array(s.record(s.string(), s.unknown()))),
      promotionTasks: s.optional(s.array(s.record(s.string(), s.unknown()))),
      pruneResourceTypes: s.optional(s.array(s.lazy(() => akuityKargoV1PruneResourceTypeSchema))),
      repoCredentials: s.optional(s.array(s.record(s.string(), s.unknown()))),
      roleBindings: s.optional(s.array(s.record(s.string(), s.unknown()))),
      roles: s.optional(s.array(s.record(s.string(), s.unknown()))),
      serviceAccounts: s.optional(s.array(s.record(s.string(), s.unknown()))),
      stages: s.optional(s.array(s.record(s.string(), s.unknown()))),
      warehouses: s.optional(s.array(s.record(s.string(), s.unknown()))),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
