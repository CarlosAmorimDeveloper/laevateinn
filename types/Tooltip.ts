import { ReactNode } from "react";
export interface TooltipProps {
  childrenContent?: ReactNode;
  childrenTrigger?: ReactNode;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  defaultOpen?: boolean;
}
