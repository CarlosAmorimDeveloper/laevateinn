import { Region } from "../../../types/region";

export interface IActiveBannerItemFooter {
  className?: string;
  companyName?: string | null | undefined;
  currency?: Region;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  percent?: string;
  price?: string | null | undefined;
  ticker?: string | null;
  variation?: string;
}
