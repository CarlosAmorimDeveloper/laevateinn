import { MouseEventHandler } from "react";
export interface IExchangeCard {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  title?: string | null;
  description?: string | null;
  titleIcon?: JSX.Element | null;
  rightIcon?: JSX.Element | null;
}
