import { MouseEventHandler } from "react";
export interface IFixedIncomeItemFavorite {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  error?: string;
  isFavorite?: boolean;
  loading?: boolean;
  onClick?: MouseEventHandler;
  onEditClick?: MouseEventHandler;
  onHeartClick?: MouseEventHandler;
  tagData?: string[] | null;
  title?: string | null;
}
