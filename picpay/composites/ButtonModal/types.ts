import { IButton } from "../Button/Button";

export interface IButtonModal extends IButton {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  label?: string;
  loading?: boolean;
  title?: string;
}
