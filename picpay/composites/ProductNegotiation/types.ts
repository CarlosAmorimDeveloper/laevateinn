import { MouseEventHandler } from "react";

export interface IProductNegotiation {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  leftButtonClick?: MouseEventHandler;
  leftButtonLabel?: string | null;
  loading?: boolean;
  rightButtonClick?: MouseEventHandler;
  rightButtonLabel?: string | null;
}
