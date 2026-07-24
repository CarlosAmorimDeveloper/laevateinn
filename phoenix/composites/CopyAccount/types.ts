import { MouseEventHandler, ReactNode } from "react";

export interface ICopyAccount {
  dataComponent?: string;
  className?: string;
  loading?: boolean;
  title?: string | null;
  description?: string | null;
  iconName?: ReactNode;
  onCopyClick?: MouseEventHandler;
}
