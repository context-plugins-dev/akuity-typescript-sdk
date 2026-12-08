import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ManifestSourceSchema,
  type AkuityArgocdV1ManifestSource,
} from "./akuity-argocd-v1-manifest-source.js";

export type AkuityArgocdV1SourceInfo = {
  clusterOverrides?: Record<string, AkuityArgocdV1ManifestSource>;
  defaultManifest?: AkuityArgocdV1ManifestSource;
  envOverrides?: Record<string, AkuityArgocdV1ManifestSource>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SourceInfoSchema: Schema<AkuityArgocdV1SourceInfo> =
  s.object<AkuityArgocdV1SourceInfo>(
    {
      clusterOverrides: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1ManifestSourceSchema),
        ),
      ),
      defaultManifest: s.optional(s.lazy(() => akuityArgocdV1ManifestSourceSchema)),
      envOverrides: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1ManifestSourceSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
