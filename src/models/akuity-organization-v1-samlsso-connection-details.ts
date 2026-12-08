import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1SamlDigestAlgorithmSchema,
  type AkuityOrganizationV1SamlDigestAlgorithm,
} from "./akuity-organization-v1-saml-digest-algorithm.js";
import {
  akuityOrganizationV1SamlProtocolBindingSchema,
  type AkuityOrganizationV1SamlProtocolBinding,
} from "./akuity-organization-v1-saml-protocol-binding.js";
import {
  akuityOrganizationV1SamlSignatureAlgorithmSchema,
  type AkuityOrganizationV1SamlSignatureAlgorithm,
} from "./akuity-organization-v1-saml-signature-algorithm.js";

export type AkuityOrganizationV1SamlssoConnectionDetails = {
  base64EncodedSigningCert?: string;
  digestAlgorithm?: AkuityOrganizationV1SamlDigestAlgorithm;
  disableSignOut?: boolean;
  protocolBinding?: AkuityOrganizationV1SamlProtocolBinding;
  signInEndpoint?: string;
  signOutEndpoint?: string;
  signRequest?: boolean;
  signatureAlgorithm?: AkuityOrganizationV1SamlSignatureAlgorithm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1SamlssoConnectionDetailsSchema: Schema<AkuityOrganizationV1SamlssoConnectionDetails> =
  s.object<AkuityOrganizationV1SamlssoConnectionDetails>(
    {
      base64EncodedSigningCert: s.optional(s.string()),
      digestAlgorithm: s.optional(s.lazy(() => akuityOrganizationV1SamlDigestAlgorithmSchema)),
      disableSignOut: s.optional(s.boolean()),
      protocolBinding: s.optional(s.lazy(() => akuityOrganizationV1SamlProtocolBindingSchema)),
      signInEndpoint: s.optional(s.string()),
      signOutEndpoint: s.optional(s.string()),
      signRequest: s.optional(s.boolean()),
      signatureAlgorithm: s.optional(s.lazy(() => akuityOrganizationV1SamlSignatureAlgorithmSchema)),
    },
    { additionalProperties: s.json() },
  );
