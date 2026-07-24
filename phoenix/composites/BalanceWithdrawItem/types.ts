import { ReactNode } from "react";

export interface IBalanceWithdrawItem {
  className?: string;
  currency?: ReactNode;
  dataComponent?: string;
  dataTestId?: string;
  icon?: ReactNode;
  isVisible?: boolean;
  loading?: boolean;
  title?: string | null;
  titleFontSize?: number;
  value?: string | null;
  valueFontSize?: number;
}
