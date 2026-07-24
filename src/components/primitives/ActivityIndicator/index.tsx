import classNames from "classnames";
import "./styles.less";
import { IActivityIndicator } from "./types";
export * from "./types";

/**
 * ActivityIndicator
 * @example
 *   <ActivityIndicator fill='#000' />
 * @param fill retorna a cor que será renderizado.
 * @returns retorna um JSX.Element.
 */
export function ActivityIndicator({
  fill = "#00cb00",
  dataComponent = "ActivityIndicator",
  className,
  dataTestId,
  ...props
}: IActivityIndicator) {
  const inspectClassName = classNames("ActivityIndicator", className);

  return (
    <span
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
      {...props}
      style={{
        ...props.style,
        borderColor: fill,
        borderBottomColor: "transparent",
      }}
    />
  );
}
