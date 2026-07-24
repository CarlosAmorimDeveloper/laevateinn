export interface IButtonSuitability
  extends React.HTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  title?: string;
}
