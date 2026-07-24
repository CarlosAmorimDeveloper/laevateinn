import { MouseEventHandler } from "react";
import { Region } from "../../../types/region";

export interface IItemMenu {
  dataTestId?: string;
  onClick?: MouseEventHandler;
  region?: Region;
  selected?: boolean;
  title?: string;
  loading?: boolean;
}
