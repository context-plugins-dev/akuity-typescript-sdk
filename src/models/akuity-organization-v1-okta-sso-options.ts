import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1OktaSsoOptions = {
  clientId?: string;
  clientSecret?: string;
  domainAlias?: string;
  domainAliases?: string[];
  oktaDomain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OktaSsoOptionsSchema: Schema<AkuityOrganizationV1OktaSsoOptions> =
  s.object<AkuityOrganizationV1OktaSsoOptions>(
    {
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      domainAlias: s.optional(s.string()),
      domainAliases: s.optional(s.array(s.string())),
      oktaDomain: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
