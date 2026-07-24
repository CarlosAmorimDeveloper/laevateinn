export interface IButtonDanger
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
  iconLeft?: JSX.Element | null;
  hasIconRight?: boolean;
}
