import { ReactNode } from "react";

export interface IBannerCompanies {
  bottomLeftChildren?: ReactNode;
  bottomLeftIcon?: string;
  bottomLeftIconSelected?: string;
  bottomRightChildren?: ReactNode;
  bottomRightIcon?: string;
  bottomRightIconSelected?: string;
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  loading?: boolean;
  title?: string | null;
  topLeftChildren?: ReactNode;
  topLeftIcon?: string;
  topLeftIconSelected?: string;
  topRightChildren?: ReactNode;
  topRightIcon?: string;
  topRightIconSelected?: string;
}
