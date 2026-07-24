import { MouseEventHandler, ReactNode } from "react";

export interface IActiveBannerItemHeader {
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  href?: string;
  id?: number | string;
  image?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  tickerFallback?: string;
}
