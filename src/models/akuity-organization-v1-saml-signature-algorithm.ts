import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1SamlSignatureAlgorithm = {
  SamlSignatureAlgorithmUnspecified: "SAML_SIGNATURE_ALGORITHM_UNSPECIFIED",
  SamlSignatureAlgorithmRsaSha256: "SAML_SIGNATURE_ALGORITHM_RSA_SHA256",
  SamlSignatureAlgorithmRsaSha1: "SAML_SIGNATURE_ALGORITHM_RSA_SHA1",
} as const;
export type AkuityOrganizationV1SamlSignatureAlgorithm =
  | (typeof AkuityOrganizationV1SamlSignatureAlgorithm)[keyof typeof AkuityOrganizationV1SamlSignatureAlgorithm]
  | (string & {});

export const akuityOrganizationV1SamlSignatureAlgorithmSchema: EnumSchema<AkuityOrganizationV1SamlSignatureAlgorithm> =
  s.enumOf<AkuityOrganizationV1SamlSignatureAlgorithm>(AkuityOrganizationV1SamlSignatureAlgorithm);
