import { ReactNode } from "react";
import { IButton } from "../../../dash/composites/Button/Button";

export interface INavbarItem extends IButton {
  className?: string;
  dataComponent?: string;
  hasIcon?: boolean;
  iconFill?: string;
  item: ReactNode;
  itemContent?: ReactNode;
  loading?: boolean;
  color?: string;
  dataTestId?: string;
}
