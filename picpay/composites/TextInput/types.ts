import { MouseEventHandler } from "react";
import { MaskedInputProps } from "rsuite";
import { IInput } from "../../../src/components/primitives/Input";

export interface ITextInputComp {
  descriptionError?: string;
  error?: boolean;
  icon?: JSX.Element | null;
  loading?: boolean;
  onClickIcon?: MouseEventHandler;
  /** @deprecated utilizar placeholder*/
  title?: string;
  showFooter?: boolean;
  subLabel?: string;
}

export interface ITextInput extends Omit<IInput, "ref">, ITextInputComp {
  inputMaskProps?: Omit<MaskedInputProps, "onBlur" | "onFocus">;
}
