import { MouseEventHandler } from "react";

export interface FixedIncomeItemProps {
  tabButtons?: string[];
  title?: string;
  description?: string;
  subDescription?: string;
  subDescriptionColor?: string;
  subDescriptionSize?: 12 | 14;
  minimumValueTitle?: string;
  minimumValue?: string;
  profitabilityTitle?: string;
  profitabilityPercentage?: string;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  error?: string;
  onClickCard?: MouseEventHandler;
  onClickInfo?: MouseEventHandler;
}
