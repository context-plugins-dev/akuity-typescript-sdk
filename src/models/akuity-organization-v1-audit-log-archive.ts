import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { googleTypeDateSchema, type GoogleTypeDate } from "./google-type-date.js";

export type AkuityOrganizationV1AuditLogArchive = {
  endDate?: GoogleTypeDate;
  presignedUrl?: string;
  presignedUrlExpiration?: string;
  records?: number;
  startDate?: GoogleTypeDate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditLogArchiveSchema: Schema<AkuityOrganizationV1AuditLogArchive> =
  s.object<AkuityOrganizationV1AuditLogArchive>(
    {
      endDate: s.optional(s.lazy(() => googleTypeDateSchema)),
      presignedUrl: s.optional(s.string()),
      presignedUrlExpiration: s.optional(s.string()),
      records: s.optional(s.int()),
      startDate: s.optional(s.lazy(() => googleTypeDateSchema)),
    },
    { additionalProperties: s.json() },
  );
