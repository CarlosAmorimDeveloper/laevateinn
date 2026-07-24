import { MouseEventHandler } from "react";

export interface ISelectTrade {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  loading?: boolean;
  onChangeCheck: (selected: boolean) => void;
  onClick?: MouseEventHandler;
  title?: string | null;
  valueCheck?: boolean;
}
