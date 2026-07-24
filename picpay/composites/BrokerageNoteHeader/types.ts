import { MouseEventHandler } from "react";

export interface IBrokerageNoteHeader {
  // titleMail?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  icon?: JSX.Element | null;
  loading?: boolean;
  onClickDate?: MouseEventHandler;
  titleDate?: string;
  titleDownload?: string;
  titleView?: string;
}
