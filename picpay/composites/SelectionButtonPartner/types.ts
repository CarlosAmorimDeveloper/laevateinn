import { MouseEventHandler, ReactNode } from "react";

export interface ISelectionButtonPartner {
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string | null;
  isPartner: boolean;
  loading?: boolean;
  onChangeCheck: (selected: boolean) => void;
  onClick?: MouseEventHandler;
  title?: string | null;
  valueCheck: boolean;
}
