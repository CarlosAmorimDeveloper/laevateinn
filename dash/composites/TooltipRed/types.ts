import { ReactNode } from "react";

export interface ITooltipRed {
  children?: ReactNode;
  className?: string;
  content?: ReactNode;
  dataComponent?: string;
  dataTestId?: string;
  direction?: "top" | "right" | "bottom" | "left";
  loading?: boolean;
}
