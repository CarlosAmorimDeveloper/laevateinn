import { MouseEventHandler, ReactNode } from "react";

export interface IInformsMarketItem {
  calendarIcon?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  day?: string | null;
  descripitionFontWeight?: number;
  descripitionMarginBottom?: number;
  description?: string | null;
  loading?: boolean;
  month?: string | null;
  onShareClick?: MouseEventHandler;
  period?: string | null;
  periodUndefined?: string | null;
  title?: string | null;
}
