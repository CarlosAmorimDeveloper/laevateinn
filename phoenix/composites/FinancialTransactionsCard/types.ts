import { MouseEventHandler } from "react";
export interface IFinancialTransactionsCard {
  error?: string;
  loading?: boolean;
  dataComponent?: string;
  className?: string;
  number?: string;
  title?: string;
  iconButton?: string;
  onClickButton?: MouseEventHandler;
  href?: string;
  dataTestId?: string;
}
