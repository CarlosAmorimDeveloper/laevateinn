export interface IDualSelector {
  className?: string;
  dataComponent?: string;
  isOn?: boolean;
  leftText?: string | null;
  loading?: boolean;
  onClick: (id: boolean) => void;
  rightText?: string | null;
}
