import { ReactNode } from "react";

export interface IEditPhotoFooter {
  buttonLabelSave?: string;
  buttonLabelUpdate?: string;
  children?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string;
  error?: string;
  loading?: boolean;
  onClickSave: string;
  onClickUpdate: string;
  title?: string;
}
