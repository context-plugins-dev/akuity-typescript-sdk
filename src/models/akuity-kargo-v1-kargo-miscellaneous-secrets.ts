import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1DataDogRolloutsSecretSchema,
  type AkuityKargoV1DataDogRolloutsSecret,
} from "./akuity-kargo-v1-data-dog-rollouts-secret.js";
import {
  akuityKargoV1InfluxDbRolloutsSecretSchema,
  type AkuityKargoV1InfluxDbRolloutsSecret,
} from "./akuity-kargo-v1-influx-db-rollouts-secret.js";
import {
  akuityKargoV1NewRelicRolloutsSecretSchema,
  type AkuityKargoV1NewRelicRolloutsSecret,
} from "./akuity-kargo-v1-new-relic-rollouts-secret.js";

export type AkuityKargoV1KargoMiscellaneousSecrets = {
  datadogRolloutsSecret?: AkuityKargoV1DataDogRolloutsSecret;
  influxdbRolloutsSecret?: AkuityKargoV1InfluxDbRolloutsSecret;
  newrelicRolloutsSecret?: AkuityKargoV1NewRelicRolloutsSecret;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoMiscellaneousSecretsSchema: Schema<AkuityKargoV1KargoMiscellaneousSecrets> =
  s.object<AkuityKargoV1KargoMiscellaneousSecrets>(
    {
      datadogRolloutsSecret: s.optional(s.lazy(() => akuityKargoV1DataDogRolloutsSecretSchema)),
      influxdbRolloutsSecret: s.optional(s.lazy(() => akuityKargoV1InfluxDbRolloutsSecretSchema)),
      newrelicRolloutsSecret: s.optional(s.lazy(() => akuityKargoV1NewRelicRolloutsSecretSchema)),
    },
    { additionalProperties: s.json() },
  );
