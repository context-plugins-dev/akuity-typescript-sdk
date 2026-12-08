import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GoogleWorkspaceSsoOptions = {
  clientId?: string;
  clientSecret?: string;
  domainAliases?: string[];
  googleWorkspaceDomain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GoogleWorkspaceSsoOptionsSchema: Schema<AkuityOrganizationV1GoogleWorkspaceSsoOptions> =
  s.object<AkuityOrganizationV1GoogleWorkspaceSsoOptions>(
    {
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      domainAliases: s.optional(s.array(s.string())),
      googleWorkspaceDomain: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
