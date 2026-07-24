import { Region } from "../../../types/region";
export interface ITextDayVariation {
  className?: string;
  currency?: Region;
  hasCurrencyIcon?: boolean;
  hasIndicator?: boolean;
  loading?: boolean;
  percentage: string;
  sensitiveInfo?: boolean;
  spacing?: string | number;
  value: string;
  variation: string;
  dataTestId?: string;
}
