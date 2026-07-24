export interface ISwitch
  extends Omit<
    React.DetailedHTMLProps<
      React.InputHTMLAttributes<HTMLInputElement>,
      HTMLInputElement
    >,
    "type"
  > {
  dataComponent?: string;
  dataTestId?: string;
  loading?: boolean;
  error?: string | null;
}
