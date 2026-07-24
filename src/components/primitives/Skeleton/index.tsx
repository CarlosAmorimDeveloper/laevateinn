import classNames from "classnames";
import { Box } from "../../primitives/Box";
import "./styles.less";
import { ISkeleton } from "./types";

export * from "./types";

export function Skeleton({
  borderRadius = 8,
  className,
  dataComponent = "Skeleton",
  height = 16,
  width = 100,
  dataTestId,
  ...props
}: ISkeleton) {
  const inspectClassName = classNames("Skeleton", className);
  return (
    <Box
      data-component={dataComponent}
      className={inspectClassName}
      data-testid={dataTestId}
      style={className ? {} : { height, width, borderRadius, ...props.style }}
      {...props}
    />
  );
}
