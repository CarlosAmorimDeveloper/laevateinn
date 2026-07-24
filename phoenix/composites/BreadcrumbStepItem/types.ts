import { MouseEventHandler } from "react";

export interface IBreadcrumbStepItem {
  active?: boolean;
  className?: string;
  dataComponent?: string;
  hasBold?: boolean;
  label?: string;
  labelColor?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  separatorIcon?: JSX.Element;
  dataTestId?: string;
}
