import { OrderStatus } from "../../../types/orderStatus";

export interface IMovementsItem {
  ammount?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  date?: string | null;
  error?: string;
  hour?: string | null;
  loading?: boolean;
  orderStatus?: OrderStatus;
  orderType?: string | null;
  ticker?: string | null;
  totalValue?: string | null;
  type?: string | null;
  value?: string | null;
  orderStatusName?: string | null;
}
