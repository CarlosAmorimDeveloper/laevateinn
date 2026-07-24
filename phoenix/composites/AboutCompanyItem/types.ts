import { ReactNode } from "react";

export interface IAboutCompanyItem {
  className?: string;
  dataComponent?: string;
  loading?: boolean;
  title?: string | null;
  label?: string | null;
  description?: string | null;
  iconAbout?: ReactNode;
}
