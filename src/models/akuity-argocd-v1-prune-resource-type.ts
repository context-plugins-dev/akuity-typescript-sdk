import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1PruneResourceType = {
  PruneResourceTypeUnspecified: "PRUNE_RESOURCE_TYPE_UNSPECIFIED",
  PruneResourceTypeAll: "PRUNE_RESOURCE_TYPE_ALL",
  PruneResourceTypeClusters: "PRUNE_RESOURCE_TYPE_CLUSTERS",
  PruneResourceTypeRepoCredentialSecrets: "PRUNE_RESOURCE_TYPE_REPO_CREDENTIAL_SECRETS",
  PruneResourceTypeConfigManagementPlugins: "PRUNE_RESOURCE_TYPE_CONFIG_MANAGEMENT_PLUGINS",
  PruneResourceTypeApplications: "PRUNE_RESOURCE_TYPE_APPLICATIONS",
  PruneResourceTypeApplicationSets: "PRUNE_RESOURCE_TYPE_APPLICATION_SETS",
  PruneResourceTypeAppProjects: "PRUNE_RESOURCE_TYPE_APP_PROJECTS",
} as const;
export type AkuityArgocdV1PruneResourceType =
  | (typeof AkuityArgocdV1PruneResourceType)[keyof typeof AkuityArgocdV1PruneResourceType]
  | (string & {});

export const akuityArgocdV1PruneResourceTypeSchema: EnumSchema<AkuityArgocdV1PruneResourceType> =
  s.enumOf<AkuityArgocdV1PruneResourceType>(AkuityArgocdV1PruneResourceType);
