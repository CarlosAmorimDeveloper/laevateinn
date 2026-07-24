export interface IButtonSecondary
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
  hasIconRight?: boolean;
  href?: string;
  iconLeft?: JSX.Element | null;
}
