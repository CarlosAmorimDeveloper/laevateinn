export interface IActiveDetails {
  ammount?: string | null;
  ammountLabel?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  error?: boolean;
  iconWallet?: JSX.Element | null;
  loading?: boolean;
  priceAverage?: string | null;
  priceAverageDescription?: string | null;
  profitability?: string;
  profitabilityLabel?: string | null;
  ticker?: string | null;
  totalValue?: string | null;
  totalValueDescription?: string | null;
}
