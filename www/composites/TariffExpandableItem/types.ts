import { ReactNode } from "react";

export interface ITariffExpandableItem {
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  description?: string;
  iconArrow?: string;
  taxZero?: string;
  title?: string;
}
