import { MouseEventHandler } from "react";

export interface IChangeConfirmation {
  borderRadiusLoading?: number;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string;
  error?: string;
  heightLoading?: number;
  hrefPrimary?: string;
  hrefSecondary?: string;
  icon?: string;
  labelPrimary?: string;
  labelSecondary?: string;
  loading?: boolean;
  onClickPrimary?: MouseEventHandler;
  onClickSecondary?: MouseEventHandler;
  title?: string;
  widthLoading?: number;
}
