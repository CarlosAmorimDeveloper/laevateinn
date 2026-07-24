import { MouseEventHandler, ReactNode } from "react";

export interface IChangeAccountItem {
  account?: string | null;
  accountLabel?: string | null;
  agency?: string | null;
  agencyLabel?: string | null;
  bankName?: string | null;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  edit?: ReactNode;
  icon?: JSX.Element;
  loading?: boolean;
  logo?: string;
  logoFallback?: string;
  name?: string | null;
  onClickEdit?: MouseEventHandler;
  selected?: boolean;
}
