import { ReactNode } from "react";

export interface IGeralWallet {
  loading?: boolean;
  dataComponent?: string;
  className?: string;

  labelAccountBalance?: string | null;
  labelInvestment?: string | null;
  labelWallet?: string | null;
  percentage?: string | null;
  valueAccountBalance?: string | null;
  valueInvestment?: string | null;
  valueWallet?: string | null;
  exchangeDollarValue?: string | null;
  exchangeRealValue?: string | null;
  exchangeIcon?: ReactNode;
  colorBar?: string;
}
