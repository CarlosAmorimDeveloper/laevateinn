import { MouseEventHandler } from "react";

export interface ITabsTedDepositItem {
  account?: string;
  accountClick?: MouseEventHandler;
  agency?: string;
  agencyClick?: MouseEventHandler;
  bank?: string;
  bankClick?: MouseEventHandler;
  className?: string;
  clientNumber?: string;
  clientNumberClick?: MouseEventHandler;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  labelAccount?: string;
  labelAgency?: string;
  labelBank?: string;
  labelClientNumber?: string;
  labelCopy?: string;
  loading?: boolean;
  title?: string;
}
