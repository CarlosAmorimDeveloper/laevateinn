export interface IActiveDetails {
  ammount?: string | null;
  ammountLabel?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  error?: boolean;
  icon?: JSX.Element;
  loading?: boolean;
  priceAverage?: string | null;
  priceAverageDescription?: string | null;
  profitability?: string;
  profitabilityLabel?: string | null;
  ticker?: string | null;
  totalValue?: string | null;
  totalValueDescription?: string | null;
}
