import { Region } from "../../../types/region";

export interface IItemMenu {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  onClick?: () => void;
  region?: Region;
  selected?: boolean;
  title?: string | null;
}
