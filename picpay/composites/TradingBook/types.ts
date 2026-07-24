export interface ITradingBook {
  bookForce: {
    buyPercentage: string | number;
    sellPercentage: string | number;
  };
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  leftLabel?: string | null;
  loading?: boolean;
  rightLabel?: string | null;
}
