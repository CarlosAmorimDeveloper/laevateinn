import { MouseEventHandler, ReactNode } from "react";

export interface IConversionOfValues {
  className?: string;
  coinLeft?: string;
  coinRight?: string;
  countryLeft?: string;
  countryRight?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string;
  href?: string;
  iconCenter?: ReactNode;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  onClick?: MouseEventHandler;
  title?: string;
}
