import { MouseEventHandler } from "react";

export interface IMyOrdersListItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  date?: string | null;
  error?: string;
  href?: string;
  labelInformation?: string;
  loading?: boolean;
  onClickInformation?: MouseEventHandler;
  orderType?: string;
  orderTypeLabel?: string;
  orderUpdateLabel?: string;
  quantity?: string;
  quantityLabel?: string;
  statusColor?: "execute" | "canceled" | "opened" | "partial-executed";
  tag?: string | null;
  tagName?: string | null;
  title?: string | null;
}

export interface IList {
  description?: string | null;
  value?: string | null;
}
