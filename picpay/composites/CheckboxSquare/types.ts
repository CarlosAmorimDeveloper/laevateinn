export interface ICheckboxSquare
  extends Omit<
    React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
    "type"
  > {
  dataComponent?: string;
  dataTestId?: string;
}
