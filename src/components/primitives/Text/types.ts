export interface IText
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLParagraphElement>,
    HTMLParagraphElement
  > {
  dataComponent?: string;
  dataTestId?: string;
}
