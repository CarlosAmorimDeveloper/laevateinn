import { IOverviewContent } from "../OverviewContent/OverviewContent";

export interface IOverviewMenu
  extends Omit<
    IOverviewContent,
    "originValue" | "convertedValue" | "textColor"
  > {
  balanceAvailable?: string;
  balanceAvailableDate?: string;
  balanceAvailableIcon?: JSX.Element | null;
  balanceAvailableLabel?: string;
  dataTestId?: string;
  nextReleases?: string;
  nextReleasesDate?: string;
  nextReleasesIcon?: JSX.Element | null;
  nextReleasesLabel?: string;
}
