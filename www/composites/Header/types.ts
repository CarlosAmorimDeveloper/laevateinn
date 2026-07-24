import { ReactNode } from "react";

export interface IHeader {
  buttonOpenAccount: string;
  buttonOpenAccountLabel?: string;
  children: ReactNode;
  className?: string;
  data: IITemHeaderData[];
  dataComponent?: string;
  dataTestId?: string;
  getIndexChildren?: (item: IITemHeaderData) => void;
}

export interface IITemHeaderData {
  hasDropdown: boolean;
  href: string;
  id: string;
  image: string;
  title: string;
}
