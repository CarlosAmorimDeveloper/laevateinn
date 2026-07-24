import { Region } from "../../../types/region";

export interface ITextPercentVariation {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  hasLeftIcon?: boolean;
  hasRightIcon?: boolean;
  iconType?: "arrow" | "pointer";
  loading?: boolean;
  percentageDayVariation?: string | null;
  region?: Region;
}
