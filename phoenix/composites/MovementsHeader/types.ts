import { MouseEventHandler } from "react";

export interface IMovementsHeader {
  ammountIcon?: JSX.Element | null;
  ammountTitle?: string | null;
  className?: string;
  dataComponent?: string;
  dateIcon?: JSX.Element | null;
  dateTitle?: string | null;
  error?: string;
  hourIcon?: JSX.Element | null;
  hourTitle?: string | null;
  loading?: boolean;
  onAmmountClick?: MouseEventHandler;
  onDateClick?: MouseEventHandler;
  onHourClick?: MouseEventHandler;
  onOrderStatusClick?: MouseEventHandler;
  onOrderTypeClick?: MouseEventHandler;
  onTickerClick?: MouseEventHandler;
  onTotalValueClick?: MouseEventHandler;
  onTypeClick?: MouseEventHandler;
  onValueClick?: MouseEventHandler;
  orderStatusIcon?: JSX.Element | null;
  orderStatusTitle?: string | null;
  orderTypeIcon?: JSX.Element | null;
  orderTypeTitle?: string | null;
  tickerIcon?: JSX.Element | null;
  tickerTitle?: string | null;
  totalValueIcon?: JSX.Element | null;
  totalValueTitle?: string | null;
  typeIcon?: JSX.Element | null;
  typeTitle?: string | null;
  valueIcon?: JSX.Element | null;
  valueTitle?: string | null;
  dataTestId?: string;
}
