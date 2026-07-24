import { Region } from "../../../types/region";

export interface IHighlights {
  className?: string;
  ContentSubscription: () => JSX.Element;
  dataComponent?: string;
  dataTestId?: string;
  icon?: string;
  loading?: boolean;
  region: Region;
  tag: string | null;
  title: string | null;
}
