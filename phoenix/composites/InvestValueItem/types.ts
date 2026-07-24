import { MouseEventHandler, ReactNode } from "react";

export interface IInvestValueItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  href?: string;
  iconName?: ReactNode;
  label?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  price?: string;
}
