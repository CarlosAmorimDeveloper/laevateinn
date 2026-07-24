import { MouseEventHandler } from "react";

export interface ICopyAccount {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  iconName?: JSX.Element | null;
  loading?: boolean;
  onCopyClick: MouseEventHandler;
  title?: string | null;
}
