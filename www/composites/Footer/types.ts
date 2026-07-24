import { ReactNode } from "react";

export interface IFooter {
  childrenAbout?: ReactNode;
  childrenDocuments?: ReactNode;
  childrenHelp?: ReactNode;
  childrenInvest?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  iconLogo?: string;
  iconsFooter?: JSX.Element | string | null;
  iconsSocialNetworks?: JSX.Element | string | null;
  loading?: boolean;
  titleAbout?: string;
  titleDocuments?: string;
  titleFooter?: ReactNode;
  titleHelp?: string;
  titleInvest?: string;
}
