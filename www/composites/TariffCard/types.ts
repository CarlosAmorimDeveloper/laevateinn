import { ReactNode } from "react";
export interface ITariffCard {
  alt?: string;
  className?: string;
  dataComponent?: string;
  icon?: string;
  imgLoading?: "eager" | "lazy";
  taxChildren?: ReactNode;
  titleChildren?: ReactNode;
}
