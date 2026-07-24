export interface ILink {
  id: string;
  label: string;
  href: string;
  iconName?: string;
}

export interface IDocumentCard {
  className?: string;
  data: ILink[];
  dataComponent?: string;
  dataTestId?: string;
  title: string;
  titleIcon?: string;
}
