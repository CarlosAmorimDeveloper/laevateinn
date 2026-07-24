import { MouseEventHandler, ReactNode } from "react";
export interface ICardInformation {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: ReactNode;
  iconName?: string;
  iconSelectedName: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  subDescription?: ReactNode;
  title?: string | null;
}
