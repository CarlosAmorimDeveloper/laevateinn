export interface IButtonReact
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
}
