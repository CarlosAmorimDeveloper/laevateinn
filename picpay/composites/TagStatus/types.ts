import { myOrderStatus } from "../../../types/myOrderStatus";

export interface ITagStatus {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  labelTag?: string;
  loading?: boolean;
  type?: myOrderStatus;
}
