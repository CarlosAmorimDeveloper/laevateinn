import { MouseEventHandler } from "react";
import { Region } from "../../../types/region";

export interface IGeneralInformation {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  imageFallback?: string;
  isFavorite?: boolean;
  loading?: boolean;
  loadingSubscription?: boolean;
  onHeartClick?: MouseEventHandler;
  percentVariation?: string | null;
  price?: string | null;
  region?: Region;
  src?: string;
  ticker?: string | null;
  /** @deprecated */
  tickerFallback?: string;
  tickerName?: string | null;
}
