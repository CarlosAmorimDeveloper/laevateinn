import { MouseEventHandler } from "react";

export interface IFooterTradeItem {
  buttonText?: string;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  hasPosition: boolean;
  href: string | undefined;
  inative?: boolean;
  inputSubtotal: string;
  labelSubtotal: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  side?: "buy" | "sell";
}
