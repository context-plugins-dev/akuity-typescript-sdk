import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1SyncOperationFilter = {
  appName?: string[];
  endTime?: string;
  initiatedBy?: string[];
  instanceId?: string[];
  instanceNames?: string[];
  labels?: Record<string, string>;
  projects?: string[];
  repo?: string[];
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SyncOperationFilterSchema: Schema<AkuityArgocdV1SyncOperationFilter> =
  s.object<AkuityArgocdV1SyncOperationFilter>(
    {
      appName: s.optional(s.array(s.string())),
      endTime: s.optional(s.string()),
      initiatedBy: s.optional(s.array(s.string())),
      instanceId: s.optional(s.array(s.string())),
      instanceNames: s.optional(s.array(s.string())),
      labels: s.optional(s.record(s.string(), s.string())),
      projects: s.optional(s.array(s.string())),
      repo: s.optional(s.array(s.string())),
      startTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
