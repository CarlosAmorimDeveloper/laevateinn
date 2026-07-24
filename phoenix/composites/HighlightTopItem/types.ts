import { MouseEventHandler, ReactNode } from "react";
import { Region } from "../../../types/region";

export interface IHighlightTopItem {
  children?: ReactNode;
  className?: string;
  currency?: Region;
  dataComponent?: string;
  dataTestId?: string;
  href?: string;
  id?: number | string;
  image?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  tickerFallback?: string;
}
