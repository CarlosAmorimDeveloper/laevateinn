import { ReactNode } from "react";

export interface IExtractItem {
  activityLabel?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  date?: string | null;
  description?: string | null;
  iconLeft?: ReactNode;
  loading?: boolean;
  title?: string | null;
  value?: string | null;
}
