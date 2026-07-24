import { ReactNode } from "react";
import { Props } from "react-select";

export interface IButtonDropdown extends Props {
  assistiveText?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  leftIcon?: ReactNode;
  matchFrom?: "start" | "any";
  title?: string;
}
