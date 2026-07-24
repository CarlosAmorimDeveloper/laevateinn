import { MouseEventHandler, ReactNode } from "react";

export interface IExploreListItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string;
  iconName?: ReactNode;
  loading?: boolean;
  notification?: string | null;
  onClick?: MouseEventHandler;
  title?: string;
}
