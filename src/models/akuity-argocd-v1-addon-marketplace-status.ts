import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonEventSchema,
  type AkuityArgocdV1AddonEvent,
} from "./akuity-argocd-v1-addon-event.js";

export type AkuityArgocdV1AddonMarketplaceStatus = {
  eventList?: AkuityArgocdV1AddonEvent[];
  lastProcessedHash?: string;
  processing?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonMarketplaceStatusSchema: Schema<AkuityArgocdV1AddonMarketplaceStatus> =
  s.object<AkuityArgocdV1AddonMarketplaceStatus>(
    {
      eventList: s.optional(s.array(s.lazy(() => akuityArgocdV1AddonEventSchema))),
      lastProcessedHash: s.optional(s.string()),
      processing: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
