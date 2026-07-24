import { MouseEventHandler } from "react";
import { IActiveFilteredItem } from "../ActiveFilteredItem/types";

export interface IActiveFilteredItemFavorite extends IActiveFilteredItem {
  className?: string;
  dataComponent?: string;
  heartIcon?: JSX.Element;
  loading?: boolean;
  onClickFavorite?: MouseEventHandler;
}
