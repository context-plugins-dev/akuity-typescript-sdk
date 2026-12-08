import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1IdInfoSchema,
  type AkuityOrganizationV1IdInfo,
} from "./akuity-organization-v1-id-info.js";

export type AkuityOrganizationV1PodInfo = {
  containers?: AkuityOrganizationV1IdInfo[];
  pod?: AkuityOrganizationV1IdInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1PodInfoSchema: Schema<AkuityOrganizationV1PodInfo> =
  s.object<AkuityOrganizationV1PodInfo>(
    {
      containers: s.optional(s.array(s.lazy(() => akuityOrganizationV1IdInfoSchema))),
      pod: s.optional(s.lazy(() => akuityOrganizationV1IdInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
