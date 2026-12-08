import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiToolSchema,
  type AkuityOrganizationV1AiTool,
} from "./akuity-organization-v1-ai-tool.js";

export type AkuityOrganizationV1ListAiToolsResponse = {
  tools?: AkuityOrganizationV1AiTool[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListAiToolsResponseSchema: Schema<AkuityOrganizationV1ListAiToolsResponse> =
  s.object<AkuityOrganizationV1ListAiToolsResponse>(
    {
      tools: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiToolSchema))),
    },
    { additionalProperties: s.json() },
  );
