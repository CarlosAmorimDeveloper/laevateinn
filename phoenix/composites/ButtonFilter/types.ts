import { IButtonReact } from "../../../src/components/primitives/ButtonReact";

export interface IButtonFilter extends IButtonReact {
  className?: string;
  dataComponent?: string;
  isSelected?: boolean;
  loading?: boolean;
}
