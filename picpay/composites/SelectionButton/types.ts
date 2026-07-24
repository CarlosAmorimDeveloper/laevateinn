import { MouseEventHandler } from "react";

export interface ISelectionButton {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string | null;
  loading?: boolean | null;
  onChangeCheck: (selected: boolean) => void;
  onClick?: MouseEventHandler;
  title?: string | null;
  valueCheck: boolean;
}
