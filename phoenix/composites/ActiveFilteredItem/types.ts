import { MouseEventHandler } from "react";

export interface IActiveFilteredItem {
  bordered?: boolean;
  className?: string;
  ContentSubscription: () => JSX.Element;
  dataComponent?: string;
  dataTestId?: string;
  href: string;
  icon?: string;
  loading?: boolean;
  onClick?: MouseEventHandler;
  tag: string;
  title: string;
}
