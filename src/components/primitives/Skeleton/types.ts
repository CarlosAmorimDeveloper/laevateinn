import { IBox } from "../../primitives/Box/types";

export type percentageInputShimmer = `${number}%`;

export interface ISkeleton extends IBox {
  dataComponent?: string;
  borderRadius?: number;
  height?: number | percentageInputShimmer;
  width?: number | percentageInputShimmer;
}
