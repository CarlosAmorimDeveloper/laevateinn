export interface IButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
  href?: string;
  isNextJs?: boolean;
  mode?: "primary" | "secondary" | "tertiary";
}
