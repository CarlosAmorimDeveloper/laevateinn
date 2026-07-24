import { IInput } from "../../../src/components/primitives/Input";

export interface IInputVerify extends Omit<IInput, "ref"> {
  descriptionError?: string;
  error?: boolean;
  success?: boolean;
  hidePassword?: boolean;
  loading?: boolean;
  /** @deprecated utilizar placeholder*/
  title?: string;
}
