import { Region } from "../../../types/region";

export interface IActiveFilteredItem {
  bordered?: boolean;
  ContentSubscription: () => JSX.Element;
  dataTestId?: string;
  icon: string;
  loading?: boolean;
  region: Region;
  tag: string;
  title: string;
}
