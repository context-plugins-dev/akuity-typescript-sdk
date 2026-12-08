import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityKargoV1PruneResourceType = {
  PruneResourceTypeUnspecified: "PRUNE_RESOURCE_TYPE_UNSPECIFIED",
  PruneResourceTypeAll: "PRUNE_RESOURCE_TYPE_ALL",
  PruneResourceTypeAgents: "PRUNE_RESOURCE_TYPE_AGENTS",
  PruneResourceTypeProjects: "PRUNE_RESOURCE_TYPE_PROJECTS",
  PruneResourceTypeWarehouses: "PRUNE_RESOURCE_TYPE_WAREHOUSES",
  PruneResourceTypeStages: "PRUNE_RESOURCE_TYPE_STAGES",
  PruneResourceTypeAnalysisTemplates: "PRUNE_RESOURCE_TYPE_ANALYSIS_TEMPLATES",
  PruneResourceTypePromotionTasks: "PRUNE_RESOURCE_TYPE_PROMOTION_TASKS",
  PruneResourceTypeClusterPromotionTasks: "PRUNE_RESOURCE_TYPE_CLUSTER_PROMOTION_TASKS",
  PruneResourceTypeRepoCredentials: "PRUNE_RESOURCE_TYPE_REPO_CREDENTIALS",
  PruneResourceTypeServiceAccounts: "PRUNE_RESOURCE_TYPE_SERVICE_ACCOUNTS",
  PruneResourceTypeRoles: "PRUNE_RESOURCE_TYPE_ROLES",
  PruneResourceTypeRoleBindings: "PRUNE_RESOURCE_TYPE_ROLE_BINDINGS",
  PruneResourceTypeConfigmaps: "PRUNE_RESOURCE_TYPE_CONFIGMAPS",
  PruneResourceTypeProjectConfigs: "PRUNE_RESOURCE_TYPE_PROJECT_CONFIGS",
  PruneResourceTypeMessageChannels: "PRUNE_RESOURCE_TYPE_MESSAGE_CHANNELS",
  PruneResourceTypeClusterMessageChannels: "PRUNE_RESOURCE_TYPE_CLUSTER_MESSAGE_CHANNELS",
  PruneResourceTypeEventRouters: "PRUNE_RESOURCE_TYPE_EVENT_ROUTERS",
} as const;
export type AkuityKargoV1PruneResourceType =
  | (typeof AkuityKargoV1PruneResourceType)[keyof typeof AkuityKargoV1PruneResourceType]
  | (string & {});

export const akuityKargoV1PruneResourceTypeSchema: EnumSchema<AkuityKargoV1PruneResourceType> =
  s.enumOf<AkuityKargoV1PruneResourceType>(AkuityKargoV1PruneResourceType);
