import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1KustomizeImage = {
  digest?: string;
  name?: string;
  newName?: string;
  newTag?: string;
  tagSuffix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1KustomizeImageSchema: Schema<AkuityArgocdV1KustomizeImage> =
  s.object<AkuityArgocdV1KustomizeImage>(
    {
      digest: s.optional(s.string()),
      name: s.optional(s.string()),
      newName: s.optional(s.string()),
      newTag: s.optional(s.string()),
      tagSuffix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
