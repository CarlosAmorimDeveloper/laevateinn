import { MouseEventHandler } from "react";
import { IGeneralInformation } from "../picpay";

export interface GeneralInformationFixedIncomeProps
  extends Omit<
    IGeneralInformation,
    | "ticker"
    | "percentVariation"
    | "loadingSubscription"
    | "region"
    | "tickerFallback"
    | "tickerName"
  > {
  price?: string;
  onInfoClick?: MouseEventHandler;
  priceTitle?: string;
  fixedIncomePercentage?: string;
  description?: string;
}
