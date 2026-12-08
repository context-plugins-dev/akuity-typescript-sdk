import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1ContainerType = {
  ContainerTypeUnspecified: "CONTAINER_TYPE_UNSPECIFIED",
  ContainerTypeContainer: "CONTAINER_TYPE_CONTAINER",
  ContainerTypeInitContainer: "CONTAINER_TYPE_INIT_CONTAINER",
  ContainerTypeSidecarContainer: "CONTAINER_TYPE_SIDECAR_CONTAINER",
  ContainerTypeEphemeralContainer: "CONTAINER_TYPE_EPHEMERAL_CONTAINER",
} as const;
export type AkuityOrganizationV1ContainerType =
  | (typeof AkuityOrganizationV1ContainerType)[keyof typeof AkuityOrganizationV1ContainerType]
  | (string & {});

export const akuityOrganizationV1ContainerTypeSchema: EnumSchema<AkuityOrganizationV1ContainerType> =
  s.enumOf<AkuityOrganizationV1ContainerType>(AkuityOrganizationV1ContainerType);
