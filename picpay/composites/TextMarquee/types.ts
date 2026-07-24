import { IText } from "../../../src/components/primitives/Text/types";

export interface ITextMarquee extends IText {
  dataComponent?: string;
  dataTestId?: string;
}
