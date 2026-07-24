import { Region } from "../../../types/region";

export interface ITextPercentVariation {
  className?: string;
  dataComponent?: string;
  hasLeftIcon?: boolean;
  hasRightIcon?: boolean;
  iconType?: "arrow" | "pointer";
  loading?: boolean;
  percentageDayVariation?: string | null;
  region?: Region;
  dataTestId?: string;
}
