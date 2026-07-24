import { ReactNode } from "react";

export interface IBalanceDetail {
  className?: string;
  currency?: ReactNode;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  icon?: ReactNode;
  loading?: boolean;
  title?: string | null;
  titleFontSize?: number;
  value?: string | null;
  valueFontSize?: number;
}
