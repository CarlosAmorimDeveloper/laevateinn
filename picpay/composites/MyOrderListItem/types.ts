import { myOrderStatus } from "./../../../types/myOrderStatus";
export interface IMyOrderListItem {
  className?: string;
  company?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  href?: string;
  iconArrow?: JSX.Element | null;
  labelTag?: string;
  loading?: boolean;
  onClickArrow?: () => void;
  orderTypeLabel?: string;
  orderTypeValue?: string;
  quantityLabel?: string;
  quantityValue?: string;
  ticker?: string;
  tickerImage?: string;
  type?: myOrderStatus;
  updateLabel?: string;
  updateValue?: string;
}
