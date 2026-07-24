import { ReactNode } from "react";

export interface IButtonFloat
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
  icon?: ReactNode;
}
