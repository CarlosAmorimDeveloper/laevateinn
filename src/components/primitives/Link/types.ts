export interface ILink extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  dataTestId?: string;
  href: string;
}
