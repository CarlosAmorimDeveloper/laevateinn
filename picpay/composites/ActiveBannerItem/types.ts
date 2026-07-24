import { Region } from "../../../types/region";

export interface IActiveBannerItem {
  className?: string;
  ContentSubscription: () => JSX.Element;
  dataComponent?: string;
  dataTestId?: string;
  icon: string;
  loading?: boolean;
  region: Region;
  tag: string;
  title: string;
}
