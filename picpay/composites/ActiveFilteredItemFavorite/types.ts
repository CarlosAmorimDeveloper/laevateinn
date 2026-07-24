import { MouseEventHandler } from "react";
import { Region } from "../../../types/region";

export interface IActiveFilteredItemFavorite {
  bordered?: boolean;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  icon: string;
  isEditing?: boolean;
  isFavorite?: boolean;
  loading?: boolean;
  loadingSubscription?: boolean;
  onClick?: MouseEventHandler;
  onHeartClick?: MouseEventHandler;
  percentual?: string;
  region: Region;
  tag: string;
  title: string;
  value: string;
}
