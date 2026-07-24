import { MouseEventHandler } from "react";
import { ITextInput } from "../picpay";

export interface TextInputCenteredProps
  extends Omit<ITextInput, "onClickIcon" | "icon"> {
  leftIcon?: JSX.Element;
  onClickLeftIcon?: MouseEventHandler;
  rightIcon?: JSX.Element;
  onClickRightIcon?: MouseEventHandler;
}
