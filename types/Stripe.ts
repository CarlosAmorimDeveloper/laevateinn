import { ReactNode } from "react";

export interface StripeProps {
  loading?: boolean;
  error?: string;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  backgroundColor?: string;
  children?: ReactNode;
}
