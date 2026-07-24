import { ReactNode } from "react";

export interface IBannerDocument {
  children?: ReactNode;
  childrenHeading?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  iconHelp?: string;
  imageBackground?: string;
}
