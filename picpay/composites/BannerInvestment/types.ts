import { MouseEventHandler } from "react";
import { IText } from "../../../src/components/primitives/Text/types";
export interface IBannerInvestment {
  br?: boolean;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description: IText;
  icon: string;
  onClick: MouseEventHandler;
  title: string;
  us?: boolean;
  loading?: boolean;
}
