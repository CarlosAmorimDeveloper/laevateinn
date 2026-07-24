export interface IOrderDetails {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  label?: string;
  loading?: boolean;
  ticker?: string;
  tickerImage?: string;
  title?: string;
  type?: "execute" | "canceled" | "opened" | "partial-executed";
}
