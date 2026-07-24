export interface IActivityIndicator
  extends React.HTMLAttributes<HTMLSpanElement> {
  dataComponent?: string;
  dataTestId?: string;
  fill?: string;
}
