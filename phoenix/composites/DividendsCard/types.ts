import { MouseEventHandler } from "react";

import { ISkeleton } from "../../../src/components/primitives/Skeleton";
import { Region } from "../../../types/region";

export interface IDividendsCard {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  hrefInformation?: string;
  hrefSeeMore?: string;
  iconCurrency?: Region;
  iconInfo?: boolean;
  label?: string | null;
  loading?: boolean;
  loadingProps?: ISkeleton;
  onClickInformation?: MouseEventHandler;
  onClickSeeMore?: MouseEventHandler;
  seeMoreLabel?: string | null;
  testID?: string;
  tickerDatePrimary?: string | null;
  tickerDateSecundary?: string | null;
  tickerDateTertiary?: string | null;
  tickerNamePrimary?: string | null;
  tickerNameSecundary?: string | null;
  tickerNameTertiary?: string | null;
  title?: string | null;
  titleTicker?: string | null;
  value?: string | null;
}
