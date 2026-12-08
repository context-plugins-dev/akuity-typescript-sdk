import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1PruneResourceTypeSchema,
  type AkuityArgocdV1PruneResourceType,
} from "./akuity-argocd-v1-prune-resource-type.js";
import { akuityTypesIdV1TypeSchema, type AkuityTypesIdV1Type } from "./akuity-types-id-v1-type.js";

export type AkuityArgocdV1ApplyInstanceRequest = {
  appProjects?: Record<string, unknown>[];
  applicationSetSecret?: Record<string, unknown>;
  applicationSets?: Record<string, unknown>[];
  applications?: Record<string, unknown>[];
  argocd?: Record<string, unknown>;
  argocdConfigmap?: Record<string, unknown>;
  argocdKnownHostsConfigmap?: Record<string, unknown>;
  argocdRbacConfigmap?: Record<string, unknown>;
  argocdSecret?: Record<string, unknown>;
  argocdTlsCertsConfigmap?: Record<string, unknown>;
  clusters?: Record<string, unknown>[];
  configManagementPlugins?: Record<string, unknown>[];
  id?: string;
  idType?: AkuityTypesIdV1Type;
  imageUpdaterConfigmap?: Record<string, unknown>;
  imageUpdaterSecret?: Record<string, unknown>;
  imageUpdaterSshConfigmap?: Record<string, unknown>;
  notificationsConfigmap?: Record<string, unknown>;
  notificationsSecret?: Record<string, unknown>;
  organizationId?: string;
  pruneClusters?: boolean;
  pruneRepoCredentialSecrets?: boolean;
  pruneResourceTypes?: AkuityArgocdV1PruneResourceType[];
  repoCredentialSecrets?: Record<string, unknown>[];
  repoTemplateCredentialSecrets?: Record<string, unknown>[];
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ApplyInstanceRequestSchema: Schema<AkuityArgocdV1ApplyInstanceRequest> =
  s.object<AkuityArgocdV1ApplyInstanceRequest>(
    {
      appProjects: s.optional(s.array(s.record(s.string(), s.unknown()))),
      applicationSetSecret: s.optional(s.record(s.string(), s.unknown())),
      applicationSets: s.optional(s.array(s.record(s.string(), s.unknown()))),
      applications: s.optional(s.array(s.record(s.string(), s.unknown()))),
      argocd: s.optional(s.record(s.string(), s.unknown())),
      argocdConfigmap: s.optional(s.record(s.string(), s.unknown())),
      argocdKnownHostsConfigmap: s.optional(s.record(s.string(), s.unknown())),
      argocdRbacConfigmap: s.optional(s.record(s.string(), s.unknown())),
      argocdSecret: s.optional(s.record(s.string(), s.unknown())),
      argocdTlsCertsConfigmap: s.optional(s.record(s.string(), s.unknown())),
      clusters: s.optional(s.array(s.record(s.string(), s.unknown()))),
      configManagementPlugins: s.optional(s.array(s.record(s.string(), s.unknown()))),
      id: s.optional(s.string()),
      idType: s.optional(s.lazy(() => akuityTypesIdV1TypeSchema)),
      imageUpdaterConfigmap: s.optional(s.record(s.string(), s.unknown())),
      imageUpdaterSecret: s.optional(s.record(s.string(), s.unknown())),
      imageUpdaterSshConfigmap: s.optional(s.record(s.string(), s.unknown())),
      notificationsConfigmap: s.optional(s.record(s.string(), s.unknown())),
      notificationsSecret: s.optional(s.record(s.string(), s.unknown())),
      organizationId: s.optional(s.string()),
      pruneClusters: s.optional(s.boolean()),
      pruneRepoCredentialSecrets: s.optional(s.boolean()),
      pruneResourceTypes: s.optional(s.array(s.lazy(() => akuityArgocdV1PruneResourceTypeSchema))),
      repoCredentialSecrets: s.optional(s.array(s.record(s.string(), s.unknown()))),
      repoTemplateCredentialSecrets: s.optional(s.array(s.record(s.string(), s.unknown()))),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
