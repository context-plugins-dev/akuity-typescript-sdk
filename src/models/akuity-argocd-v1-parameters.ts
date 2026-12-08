import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1DynamicSchema, type AkuityArgocdV1Dynamic } from "./akuity-argocd-v1-dynamic.js";
import {
  akuityArgocdV1ParameterAnnouncementSchema,
  type AkuityArgocdV1ParameterAnnouncement,
} from "./akuity-argocd-v1-parameter-announcement.js";

export type AkuityArgocdV1Parameters = {
  dynamic?: AkuityArgocdV1Dynamic;
  static?: AkuityArgocdV1ParameterAnnouncement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ParametersSchema: Schema<AkuityArgocdV1Parameters> =
  s.object<AkuityArgocdV1Parameters>(
    {
      dynamic: s.optional(s.lazy(() => akuityArgocdV1DynamicSchema)),
      static: s.optional(s.array(s.lazy(() => akuityArgocdV1ParameterAnnouncementSchema))),
    },
    { additionalProperties: s.json() },
  );
