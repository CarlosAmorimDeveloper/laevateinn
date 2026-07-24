import { MouseEventHandler } from "react";
import { Region } from "../../../types/region";

export interface IFilterButtonListItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  region?: Region;
  selected?: boolean;
  title: string;
  type?: "thematic" | "default";
}
