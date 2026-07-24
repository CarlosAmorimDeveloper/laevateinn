export interface IActionAlert extends React.HTMLAttributes<HTMLSpanElement> {
  dataComponent?: string;
  dataTestId?: string;
  iconAction?: JSX.Element | null;
  title?: string;
  loading?: boolean;
  titleFontSize?: string | number;
  titleAlign?:
    | "start"
    | "end"
    | "left"
    | "right"
    | "center"
    | "justify"
    | "match-parent";
  iconAlign?:
    | "auto"
    | "baseline"
    | "center"
    | "flex-end"
    | "flex-start"
    | "inherit"
    | "initial"
    | "stretch";
  titleWeight?:
    | "900"
    | "800"
    | "700"
    | "600"
    | "500"
    | "400"
    | "300"
    | "200"
    | "100";
  titleDecoration?: "underline" | "none";
}
