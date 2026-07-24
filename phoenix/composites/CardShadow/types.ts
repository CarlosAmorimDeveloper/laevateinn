import { ReactNode } from "react";
import { IBox } from "../../../src/components/primitives/Box";
export interface ICardShadow extends IBox {
  boxShadow?: string;
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  height?: string | number;
  width?: string | number;
}
