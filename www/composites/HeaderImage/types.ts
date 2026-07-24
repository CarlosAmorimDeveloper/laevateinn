import { ReactNode } from "react";

export interface IHeaderImage {
  alt?: string;
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  hasOpacity?: boolean;
  loading?: "eager" | "lazy";
  src?: string;
}
