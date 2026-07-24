import { MouseEventHandler } from "react";
import { myOrderStatus } from "./../../../types/myOrderStatus";

export interface ITimeStep {
  className?: string;
  connector?: boolean;
  dataComponent?: string;
  dataTestId?: string;
  icon?: JSX.Element | null;
  label?: string | null;
  loading?: boolean;
  onClick?: MouseEventHandler;
  status?: myOrderStatus;
  statusLabel?: string;
}
