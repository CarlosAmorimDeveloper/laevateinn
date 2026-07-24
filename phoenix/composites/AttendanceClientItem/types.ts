import { OrderStatus } from "../../../types/orderStatus";

export interface IAttendanceClientItem {
  attendanceLabel?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  dateLabel?: string | null;
  error?: string;
  hourLabel?: string | null;
  loading?: boolean;
  orderStatus?: OrderStatus;
  orderStatusName?: string | null;
  problemLabel?: string | null;
  solutionLabel?: string | null;
  typeLabel?: string | null;
  whatLabel?: string | null;
}
