import { MouseEventHandler } from "react";

export interface IBankAccountDetails {
  account?: string;
  agency?: string;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  icon?: JSX.Element | null;
  loading?: boolean;
  name?: string;
  onClickEdit: MouseEventHandler;
  tickerImage?: string;
  title?: string;
}
