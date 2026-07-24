import { MouseEventHandler } from "react";
import { Region } from "../../../types/region";

export interface IBalance {
  ContentSubscription: () => JSX.Element;
  dataComponent?: string;
  dataTestId?: string;
  icon: JSX.Element | null;
  loading?: boolean;
  onClickCard?: MouseEventHandler;
  onClickInfo?: MouseEventHandler;
  region: Region;
  sensitiveInfo?: boolean;
  title: string;
  toogleSensitive?: MouseEventHandler;
  type: "balance" | "profitability";
}
