import { MouseEventHandler } from "react";

export interface IInformCard {
  activeDescription?: string | null;
  activePress?: MouseEventHandler;
  activeValue?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  hrefActive?: string;
  hrefOrder?: string;
  hrefSaleOff?: string;
  iconArrow?: string | JSX.Element | null;
  iconInfo?: string | JSX.Element | null;
  loading?: boolean;
  orderDescription: string | null;
  orderPress?: MouseEventHandler;
  orderValue?: string | null;
  saleOffDescription?: string | null;
  saleOffPress?: MouseEventHandler;
  saleOffValue?: string | null;
  title?: string | null;
}
