import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ExportInstanceResponse = {
  appProjects?: Record<string, unknown>[];
  applicationSets?: Record<string, unknown>[];
  applications?: Record<string, unknown>[];
  argocd?: Record<string, unknown>;
  argocdConfigmap?: Record<string, unknown>;
  argocdKnownHostsConfigmap?: Record<string, unknown>;
  argocdRbacConfigmap?: Record<string, unknown>;
  argocdTlsCertsConfigmap?: Record<string, unknown>;
  clusters?: Record<string, unknown>[];
  configManagementPlugins?: Record<string, unknown>[];
  imageUpdaterConfigmap?: Record<string, unknown>;
  imageUpdaterSshConfigmap?: Record<string, unknown>;
  notificationsConfigmap?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ExportInstanceResponseSchema: Schema<AkuityArgocdV1ExportInstanceResponse> =
  s.object<AkuityArgocdV1ExportInstanceResponse>(
    {
      appProjects: s.optional(s.array(s.record(s.string(), s.unknown()))),
      applicationSets: s.optional(s.array(s.record(s.string(), s.unknown()))),
      applications: s.optional(s.array(s.record(s.string(), s.unknown()))),
      argocd: s.optional(s.record(s.string(), s.unknown())),
      argocdConfigmap: s.optional(s.record(s.string(), s.unknown())),
      argocdKnownHostsConfigmap: s.optional(s.record(s.string(), s.unknown())),
      argocdRbacConfigmap: s.optional(s.record(s.string(), s.unknown())),
      argocdTlsCertsConfigmap: s.optional(s.record(s.string(), s.unknown())),
      clusters: s.optional(s.array(s.record(s.string(), s.unknown()))),
      configManagementPlugins: s.optional(s.array(s.record(s.string(), s.unknown()))),
      imageUpdaterConfigmap: s.optional(s.record(s.string(), s.unknown())),
      imageUpdaterSshConfigmap: s.optional(s.record(s.string(), s.unknown())),
      notificationsConfigmap: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
