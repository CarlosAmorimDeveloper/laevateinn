export interface IHeading {
  asChild?: boolean;
  className?: string;
  dataComponent?: string;
  dataTestId?: string;
  description?: string | null;
  descriptionFontSize?: string | number;
  loading?: boolean;
  textSpacing?: string | number;
  themeMode?: "light" | "dark";
  title?: string | null;
  titleFontSize?: string | number;
  titleAlign?:
    | "start"
    | "end"
    | "left"
    | "right"
    | "center"
    | "justify"
    | "match-parent";
  descriptionAlign?:
    | "start"
    | "end"
    | "left"
    | "right"
    | "center"
    | "justify"
    | "match-parent";
}
