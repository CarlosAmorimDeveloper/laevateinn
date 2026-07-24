import { MouseEventHandler } from "react";
import { Region } from "../../../types/region";

export interface IOverviewContent {
  amount?: string | null;
  balance?: string | null;
  balanceLabel?: string | null;
  className?: string;
  convertedValue?: string | null;
  dataComponent?: string | null;
  dataTestId?: string;
  iconFlag?: JSX.Element | null;
  iconProvider?: JSX.Element | null;
  investedAmount?: string | null;
  investedAmountLabel?: string | null;
  loading?: boolean;
  onClickInfo?: MouseEventHandler;
  onClickSensitiveInfo?: MouseEventHandler;
  originValue?: string | null;
  percentage?: string | number;
  providerLabel?: string | null;
  region: Region;
  sensitiveInfo?: boolean;
  textColor?: "white" | "black";
  title?: string | null;
}
