import { IBox } from "../../../src/components/primitives/Box/types";

export type percentageInputShimmer = `${number}%`;

export interface ISensitiveInfo extends IBox {
  dataComponent?: string;
  borderRadius?: number;
  height?: number | percentageInputShimmer;
  maxWidth?: number | percentageInputShimmer | undefined;
  backgroundColor?: string;
}
