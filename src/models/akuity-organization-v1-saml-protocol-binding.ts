import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1SamlProtocolBinding = {
  SamlProtocolBindingUnspecified: "SAML_PROTOCOL_BINDING_UNSPECIFIED",
  SamlProtocolBindingHttpRedirect: "SAML_PROTOCOL_BINDING_HTTP_REDIRECT",
  SamlProtocolBindingHttpPost: "SAML_PROTOCOL_BINDING_HTTP_POST",
} as const;
export type AkuityOrganizationV1SamlProtocolBinding =
  | (typeof AkuityOrganizationV1SamlProtocolBinding)[keyof typeof AkuityOrganizationV1SamlProtocolBinding]
  | (string & {});

export const akuityOrganizationV1SamlProtocolBindingSchema: EnumSchema<AkuityOrganizationV1SamlProtocolBinding> =
  s.enumOf<AkuityOrganizationV1SamlProtocolBinding>(AkuityOrganizationV1SamlProtocolBinding);
