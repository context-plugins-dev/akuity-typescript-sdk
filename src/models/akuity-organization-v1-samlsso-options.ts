import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1SamlssoConnectionDetailsSchema,
  type AkuityOrganizationV1SamlssoConnectionDetails,
} from "./akuity-organization-v1-samlsso-connection-details.js";

export type AkuityOrganizationV1SamlssoOptions = {
  connectionDetails?: AkuityOrganizationV1SamlssoConnectionDetails;
  domain?: string;
  domainAliases?: string[];
  metadataXml?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1SamlssoOptionsSchema: Schema<AkuityOrganizationV1SamlssoOptions> =
  s.object<AkuityOrganizationV1SamlssoOptions>(
    {
      connectionDetails: s.optional(s.lazy(() => akuityOrganizationV1SamlssoConnectionDetailsSchema)),
      domain: s.optional(s.string()),
      domainAliases: s.optional(s.array(s.string())),
      metadataXml: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
