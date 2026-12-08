import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1CertificateStatus = {
  cnameNotSetSince?: Date;
  isCnameSet?: boolean;
  isIssued?: boolean;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1CertificateStatusSchema: Schema<AkuityKargoV1CertificateStatus> =
  s.object<AkuityKargoV1CertificateStatus>(
    {
      cnameNotSetSince: s.optional(s.dateTime()),
      isCnameSet: s.optional(s.boolean()),
      isIssued: s.optional(s.boolean()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
