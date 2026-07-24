export interface IDocumentItemHeader {
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  icon?: JSX.Element | string | null;
  onClickDate?: () => void;
  onClickType?: () => void;
  titleDate?: string;
  titleType?: string;
  titleUpload?: string;
  titleView?: string;
}
