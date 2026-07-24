import { MouseEventHandler } from "react";

export interface IBrokerageNote {
  // hrefMail?: string | JSX.Element | null;
  // onClickMail?: MouseEventHandler
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  descriptionDate?: string;
  error?: string;
  hrefDownload?: string;
  hrefView?: string;
  loading?: boolean;
  onClickDownload?: MouseEventHandler;
  onClickView?: MouseEventHandler;
}
