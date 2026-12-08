import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ChartDependencySchema,
  type AkuityArgocdV1ChartDependency,
} from "./akuity-argocd-v1-chart-dependency.js";

export type AkuityArgocdV1AddonEvent = {
  dependencies?: AkuityArgocdV1ChartDependency[];
  message?: string;
  time?: Date;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonEventSchema: Schema<AkuityArgocdV1AddonEvent> =
  s.object<AkuityArgocdV1AddonEvent>(
    {
      dependencies: s.optional(s.array(s.lazy(() => akuityArgocdV1ChartDependencySchema))),
      message: s.optional(s.string()),
      time: s.optional(s.dateTime()),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
