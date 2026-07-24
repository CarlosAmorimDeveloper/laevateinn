export interface IFilterButtonListItem {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  onClick?: () => void;
  pointerColor?: string;
  selected?: boolean;
  title: string;
}
