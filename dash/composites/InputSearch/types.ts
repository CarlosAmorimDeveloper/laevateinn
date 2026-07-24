import { IInput } from "../../../src/components/primitives/Input";

export interface IInputSearch extends Omit<IInput, "ref"> {
  className?: string;
  color?: "white" | "black";
  hideClearButton?: boolean;
  loading?: boolean;
  onClearText?: () => void;
}
