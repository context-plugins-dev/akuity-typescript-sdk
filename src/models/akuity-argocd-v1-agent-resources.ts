import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ApplicationControllerResourcesSchema,
  type AkuityArgocdV1ApplicationControllerResources,
} from "./akuity-argocd-v1-application-controller-resources.js";
import {
  akuityArgocdV1RepoServerResourcesSchema,
  type AkuityArgocdV1RepoServerResources,
} from "./akuity-argocd-v1-repo-server-resources.js";

export type AkuityArgocdV1AgentResources = {
  applicationController?: AkuityArgocdV1ApplicationControllerResources;
  repoServer?: AkuityArgocdV1RepoServerResources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AgentResourcesSchema: Schema<AkuityArgocdV1AgentResources> =
  s.object<AkuityArgocdV1AgentResources>(
    {
      applicationController: s.optional(s.lazy(() => akuityArgocdV1ApplicationControllerResourcesSchema)),
      repoServer: s.optional(s.lazy(() => akuityArgocdV1RepoServerResourcesSchema)),
    },
    { additionalProperties: s.json() },
  );
