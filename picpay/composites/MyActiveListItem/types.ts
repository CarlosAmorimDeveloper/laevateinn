import { MouseEventHandler } from "react";
import { ISkeleton } from "../../../src/components/primitives/Skeleton";
import { Region } from "../../../types/region";

export interface IMyActiveListItem {
  activePercentual?: string;
  activePriceVariation?: string | null;
  activeProfitabilityLabel?: string | null;
  ammount: string;
  ammountLabel: string;
  averagePrice?: string | null;
  averagePriceLabel?: string | null;
  className?: string;
  company: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  href: string;
  image: string;
  investmentValue: string;
  investmentValueLabel: string;
  loading?: boolean;
  loadingProps?: ISkeleton;
  loadingSubscription?: boolean;
  onClickExpandable?: MouseEventHandler;
  percentual: string;
  priceVariation: string;
  profitabilityDescriptionLabel?: string | null;
  profitabilityLabel?: string | null;
  region: Region;
  sensitiveInfo?: boolean;
  ticker: string;
  tickerLabel?: string | null;
  tickerValue: string;
}
