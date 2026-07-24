import { MouseEventHandler, ReactNode } from "react";
import { MaskedInputProps } from "rsuite";
import { IInput } from "../../../src/components/primitives/Input";

export interface ITextInput extends Omit<IInput, "ref"> {
  error?: boolean;
  hasIcon?: boolean;
  iconHeight?: string | number;
  iconName?: string;
  iconWidth?: string | number;
  inputMaskProps?: Omit<MaskedInputProps, "onBlur" | "onFocus">;
  loading?: boolean;
  onClickIcon?: MouseEventHandler;
  showFooter?: boolean;
  subLabel?: string;
  tooltipContent?: ReactNode;
  tooltipDirection?: "top" | "right" | "bottom" | "left";
}
