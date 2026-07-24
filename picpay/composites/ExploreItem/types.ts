import { MouseEventHandler } from "react";

export interface IExploreItem {
  dataComponent?: string;
  dataTestId?: string;
  icon: JSX.Element | null;
  onClick: MouseEventHandler;
  title: string;
  loading?: boolean;
}
