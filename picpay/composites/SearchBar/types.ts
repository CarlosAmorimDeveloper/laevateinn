import { MouseEventHandler } from "react";
import { IInput } from "../../../src/components/primitives/Input";

export interface ISearchBar extends Omit<IInput, "ref"> {
  className?: string;
  hideClearButton?: boolean;
  loading?: boolean;
  onClearText?: MouseEventHandler;
}
