export interface IBox
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  > {
  dataComponent?: string;
  dataTestId?: string;
}
