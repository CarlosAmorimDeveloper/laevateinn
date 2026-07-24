import { ReactNode } from "react";
export interface ITitle {
  alignChildren?: "space-between" | "center" | "flex-start";
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  title?: string;
}
