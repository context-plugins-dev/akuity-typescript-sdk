import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SourceInfoSchema,
  type AkuityArgocdV1SourceInfo,
} from "./akuity-argocd-v1-source-info.js";

export type AkuityArgocdV1StatusSourceUpdate = {
  cancelled?: boolean;
  initiator?: string;
  sources?: AkuityArgocdV1SourceInfo;
  startTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1StatusSourceUpdateSchema: Schema<AkuityArgocdV1StatusSourceUpdate> =
  s.object<AkuityArgocdV1StatusSourceUpdate>(
    {
      cancelled: s.optional(s.boolean()),
      initiator: s.optional(s.string()),
      sources: s.optional(s.lazy(() => akuityArgocdV1SourceInfoSchema)),
      startTimestamp: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
