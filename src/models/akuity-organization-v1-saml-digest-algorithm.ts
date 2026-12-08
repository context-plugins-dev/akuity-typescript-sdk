import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1SamlDigestAlgorithm = {
  SamlDigestAlgorithmUnspecified: "SAML_DIGEST_ALGORITHM_UNSPECIFIED",
  SamlDigestAlgorithmSha256: "SAML_DIGEST_ALGORITHM_SHA256",
  SamlDigestAlgorithmSha1: "SAML_DIGEST_ALGORITHM_SHA1",
} as const;
export type AkuityOrganizationV1SamlDigestAlgorithm =
  | (typeof AkuityOrganizationV1SamlDigestAlgorithm)[keyof typeof AkuityOrganizationV1SamlDigestAlgorithm]
  | (string & {});

export const akuityOrganizationV1SamlDigestAlgorithmSchema: EnumSchema<AkuityOrganizationV1SamlDigestAlgorithm> =
  s.enumOf<AkuityOrganizationV1SamlDigestAlgorithm>(AkuityOrganizationV1SamlDigestAlgorithm);
