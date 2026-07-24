import { MouseEventHandler } from "react";
import { IInput } from "../../../src/components/primitives/Input";

export interface ITradeResumeItem extends IInput {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  editIcon?: JSX.Element | null;
  error?: string;
  hasBottomBorder?: boolean;
  hasTopBorder?: boolean;
  href?: string;
  icon?: JSX.Element | null;
  iconFlag?: JSX.Element | null;
  isEditing?: boolean;
  label?: string;
  loading?: boolean;
  onClickEdit?: MouseEventHandler;
  onClickIcon?: MouseEventHandler;
  title?: string;
}
