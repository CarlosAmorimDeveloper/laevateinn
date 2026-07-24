export interface IUploadFile {
  buttonName?: string | null;
  className?: string;
  dataComponent?: string;
  description?: string | null;
  error?: string;
  iconName?: JSX.Element | null;
  loading?: boolean;
  onClick?: () => void;
  title?: string | null;
  titleHasBold?: boolean;
  dataTestId?: string;
}
