import { MouseEventHandler } from "react";

export interface ISearchClientHeader {
  account?: string;
  className?: string;
  client?: string;
  dataComponent?: string;
  document?: string;
  error?: string;
  icon?: JSX.Element | null;
  loading?: boolean;
  onClickAccount?: MouseEventHandler;
  onClickClient?: MouseEventHandler;
  onClickDocument?: MouseEventHandler;
  onClickOrigin?: MouseEventHandler;
  onClickScore?: MouseEventHandler;
  onClickSince?: MouseEventHandler;
  onClickStatus?: MouseEventHandler;
  origin?: string;
  score?: string;
  since?: string;
  status?: string;
  dataTestId?: string;
}
