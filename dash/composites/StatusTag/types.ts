import { OrderStatus } from "../../../types/orderStatus";

export interface IStatusTag {
  borderRadius?: string | number;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  loading?: boolean;
  name?: string | null;
  paddingBottom?: string | number;
  paddingLeft?: string | number;
  paddingRight?: string | number;
  paddingTop?: string | number;
  status?: OrderStatus;
}
