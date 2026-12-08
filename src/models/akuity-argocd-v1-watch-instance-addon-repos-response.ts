import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonRepoSchema,
  type AkuityArgocdV1AddonRepo,
} from "./akuity-argocd-v1-addon-repo.js";
import {
  akuityTypesEventsV1EventTypeSchema,
  type AkuityTypesEventsV1EventType,
} from "./akuity-types-events-v1-event-type.js";

export type AkuityArgocdV1WatchInstanceAddonReposResponse = {
  item?: AkuityArgocdV1AddonRepo;
  type?: AkuityTypesEventsV1EventType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1WatchInstanceAddonReposResponseSchema: Schema<AkuityArgocdV1WatchInstanceAddonReposResponse> =
  s.object<AkuityArgocdV1WatchInstanceAddonReposResponse>(
    {
      item: s.optional(s.lazy(() => akuityArgocdV1AddonRepoSchema)),
      type: s.optional(s.lazy(() => akuityTypesEventsV1EventTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
