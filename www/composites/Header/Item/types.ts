import { ReactNode } from "react";

export interface IItemHeader {
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  title?: string;
}
