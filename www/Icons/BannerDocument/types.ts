import { ReactNode } from "react";

export interface IBannerDocument {
  dataComponent?: string;
  dataTestId?: string;
  className?: string;
  iconHelp?: string;
  imageBackground?: string;
  children?: ReactNode;
  childrenHeading?: ReactNode;
}
