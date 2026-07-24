import { MouseEventHandler } from "react";

export interface IBankData {
  accountDescription?: string | null;
  accountIcon?: JSX.Element | null;
  accountTitle?: string | null;
  agencyDescription?: string | null;
  agencyIcon?: JSX.Element | null;
  agencyTitle?: string | null;
  bankDescription?: string | null;
  bankIcon?: JSX.Element | null;
  bankTitle?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  onAccountClick?: MouseEventHandler;
  onAgencyClick?: MouseEventHandler;
  onBankClick?: MouseEventHandler;
}
