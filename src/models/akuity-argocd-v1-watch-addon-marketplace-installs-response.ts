import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceInstallSchema,
  type AkuityArgocdV1AddonMarketplaceInstall,
} from "./akuity-argocd-v1-addon-marketplace-install.js";
import {
  akuityTypesEventsV1EventTypeSchema,
  type AkuityTypesEventsV1EventType,
} from "./akuity-types-events-v1-event-type.js";

export type AkuityArgocdV1WatchAddonMarketplaceInstallsResponse = {
  item?: AkuityArgocdV1AddonMarketplaceInstall;
  type?: AkuityTypesEventsV1EventType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1WatchAddonMarketplaceInstallsResponseSchema: Schema<AkuityArgocdV1WatchAddonMarketplaceInstallsResponse> =
  s.object<AkuityArgocdV1WatchAddonMarketplaceInstallsResponse>(
    {
      item: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceInstallSchema)),
      type: s.optional(s.lazy(() => akuityTypesEventsV1EventTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
