import { Region } from "../../../types/region";

export interface IButtonPrimary
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataComponent?: string;
  dataTestId?: string;
  hasIconRight?: boolean;
  href?: string;
  iconLeft?: string | JSX.Element | null;
  region?: Region;
  theme?: "light" | "dark";
}
