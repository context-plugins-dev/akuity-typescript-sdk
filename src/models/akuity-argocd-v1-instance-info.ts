import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ApplicationsStatusSchema,
  type AkuityArgocdV1ApplicationsStatus,
} from "./akuity-argocd-v1-applications-status.js";
import {
  akuityArgocdV1CertificateStatusSchema,
  type AkuityArgocdV1CertificateStatus,
} from "./akuity-argocd-v1-certificate-status.js";

export type AkuityArgocdV1InstanceInfo = {
  applicationsStatus?: AkuityArgocdV1ApplicationsStatus;
  certificateStatus?: AkuityArgocdV1CertificateStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1InstanceInfoSchema: Schema<AkuityArgocdV1InstanceInfo> =
  s.object<AkuityArgocdV1InstanceInfo>(
    {
      applicationsStatus: s.optional(s.lazy(() => akuityArgocdV1ApplicationsStatusSchema)),
      certificateStatus: s.optional(s.lazy(() => akuityArgocdV1CertificateStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
