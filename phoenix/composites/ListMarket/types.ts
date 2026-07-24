import { MouseEventHandler } from "react";

export interface IListMarket {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string;
  href?: string;
  iconName?: string;
  onClick?: MouseEventHandler;
  title?: string;
}
