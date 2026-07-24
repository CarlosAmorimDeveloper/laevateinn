import { MouseEventHandler } from "react";

export interface IInformCard {
  activeDescription?: string | null;
  activeInfo?: MouseEventHandler;
  activePress?: MouseEventHandler;
  activeValue?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  hrefActive?: string;
  hrefInfo?: string;
  hrefOrder?: string;
  hrefSaleOff?: string;
  iconInfo?: boolean;
  loading?: boolean;
  orderDescription: string | null;
  orderPress?: MouseEventHandler;
  orderValue?: string | null;
  saleOffDescription?: string | null;
  saleOffPress?: MouseEventHandler;
  saleOffValue?: string | null;
  title?: string | null;
  titleRight?: string;
}
