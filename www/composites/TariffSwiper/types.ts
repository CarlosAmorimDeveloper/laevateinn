import { Region } from "../../../types/region";

export interface ITariffSwiper {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  icon?: JSX.Element;
  id?: string | number;
  isSmaller?: boolean;
  loading?: boolean;
  region?: Region;
  title?: string | null;
  value?: string | null;
}
