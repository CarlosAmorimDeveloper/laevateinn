import { OrderStatus } from "../../../types/orderStatus";

export interface ISearchClientItem {
  accountBra?: string | null;
  accountUsd?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  date?: string | null;
  document?: string | null;
  error?: string;
  iconFlagBra?: string;
  iconFlagUsd?: string;
  iconOption?: string;
  iconStar?: string;
  loading?: boolean;
  name?: string | null;
  note?: string | null;
  onClickOption?: () => void;
  orderStatus?: OrderStatus;
  orderStatusName?: string | null;
  origin?: string | null;
  status?: string | null;
  year?: string | null;
}
