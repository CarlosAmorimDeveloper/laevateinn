import { Region } from "../../../types/region";

export interface IExtractItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  date?: string;
  error?: string;
  icon?: JSX.Element | null;
  label?: string;
  loading?: boolean;
  region?: Region;
  title?: string;
  value?: string;
}
