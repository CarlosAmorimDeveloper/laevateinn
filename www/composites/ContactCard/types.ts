import { ReactNode } from "react";

export interface IContactCard {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  error?: string;
  iconMail?: string;
  label?: string;
  labelContact?: ReactNode;
  loading?: boolean;
  title?: string;
  titleContact?: string;
}
