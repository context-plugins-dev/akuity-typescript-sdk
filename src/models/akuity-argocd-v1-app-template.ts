import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AppCreationOptionsSchema,
  type AkuityArgocdV1AppCreationOptions,
} from "./akuity-argocd-v1-app-creation-options.js";
import {
  akuityArgocdV1AppDeletionOptionsSchema,
  type AkuityArgocdV1AppDeletionOptions,
} from "./akuity-argocd-v1-app-deletion-options.js";
import {
  akuityArgocdV1AppSyncOptionsSchema,
  type AkuityArgocdV1AppSyncOptions,
} from "./akuity-argocd-v1-app-sync-options.js";
import {
  akuityArgocdV1HelmOptionsSchema,
  type AkuityArgocdV1HelmOptions,
} from "./akuity-argocd-v1-helm-options.js";
import {
  akuityArgocdV1KustomizeOptionsSchema,
  type AkuityArgocdV1KustomizeOptions,
} from "./akuity-argocd-v1-kustomize-options.js";

export type AkuityArgocdV1AppTemplate = {
  creationOptions?: AkuityArgocdV1AppCreationOptions;
  deletionOptions?: AkuityArgocdV1AppDeletionOptions;
  helmOptions?: AkuityArgocdV1HelmOptions;
  kustomizeOptions?: AkuityArgocdV1KustomizeOptions;
  nameTemplate?: string;
  namespaceTemplate?: string;
  projectTemplate?: string;
  syncOptions?: AkuityArgocdV1AppSyncOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppTemplateSchema: Schema<AkuityArgocdV1AppTemplate> =
  s.object<AkuityArgocdV1AppTemplate>(
    {
      creationOptions: s.optional(s.lazy(() => akuityArgocdV1AppCreationOptionsSchema)),
      deletionOptions: s.optional(s.lazy(() => akuityArgocdV1AppDeletionOptionsSchema)),
      helmOptions: s.optional(s.lazy(() => akuityArgocdV1HelmOptionsSchema)),
      kustomizeOptions: s.optional(s.lazy(() => akuityArgocdV1KustomizeOptionsSchema)),
      nameTemplate: s.optional(s.string()),
      namespaceTemplate: s.optional(s.string()),
      projectTemplate: s.optional(s.string()),
      syncOptions: s.optional(s.lazy(() => akuityArgocdV1AppSyncOptionsSchema)),
    },
    { additionalProperties: s.json() },
  );
