import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1ManagedSecretType = {
  ManagedSecretTypeUnspecified: "MANAGED_SECRET_TYPE_UNSPECIFIED",
  ManagedSecretTypeRepoCreds: "MANAGED_SECRET_TYPE_REPO_CREDS",
  ManagedSecretTypeRepository: "MANAGED_SECRET_TYPE_REPOSITORY",
} as const;
export type AkuityArgocdV1ManagedSecretType =
  | (typeof AkuityArgocdV1ManagedSecretType)[keyof typeof AkuityArgocdV1ManagedSecretType]
  | (string & {});

export const akuityArgocdV1ManagedSecretTypeSchema: EnumSchema<AkuityArgocdV1ManagedSecretType> =
  s.enumOf<AkuityArgocdV1ManagedSecretType>(AkuityArgocdV1ManagedSecretType);
