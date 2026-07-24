import { MouseEventHandler } from "react";

export interface IFixedIncomeCard {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  error?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  tag?: string | null;
  title?: string | null;
  subTitle?: string | null;
  value?: string | null;
  valueLabel?: string | null;
}
