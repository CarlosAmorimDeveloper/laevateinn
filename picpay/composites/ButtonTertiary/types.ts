export interface IButtonTertiary
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
  iconLeft?: boolean;
  hasIconRight?: boolean;
  href?: string;
}
