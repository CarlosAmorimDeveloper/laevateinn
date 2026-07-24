import { ReactNode } from "react";

export interface IDocumentsItem {
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  hasBottomLine?: boolean;
  hasTopLine?: boolean;
  loading?: boolean;
  title?: ReactNode;
}
