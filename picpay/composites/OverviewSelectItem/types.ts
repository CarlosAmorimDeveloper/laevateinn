import { MouseEventHandler } from "react";
export interface IOverviewSelectItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  selected?: boolean;
  title?: string | null;
  type?: "br" | "us" | "all";
}
