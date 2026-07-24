import { NavigationMenuProps } from "@radix-ui/react-navigation-menu";
import { ReactNode } from "react";

export interface INavbar extends NavigationMenuProps {
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  loading?: boolean;
  hasIndicator?: boolean;
  dataTestId?: string;
}
