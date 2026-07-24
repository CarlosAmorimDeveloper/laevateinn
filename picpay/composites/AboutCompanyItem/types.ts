export interface IAboutCompanyItem
  extends React.HTMLAttributes<HTMLSpanElement> {
  dataComponent?: string;
  dataTestId?: string;
  description?: string;
  error?: string;
  iconAbout?: JSX.Element | string | null;
  label?: string;
  loading?: boolean;
  title?: string;
}
