import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { ISensitiveInfo } from "./types";

export * from "./types";

export function SensitiveInfo({
  borderRadius = 0,
  className,
  dataComponent = "SensitiveInfo",
  height = 2,
  maxWidth,
  backgroundColor = "black",
  dataTestId,
  ...props
}: ISensitiveInfo) {
  const inspectClassName = classNames("SensitiveInfo-Phoenix", className);
  return (
    <Box
      data-component={dataComponent}
      className={inspectClassName}
      data-testid={dataTestId}
      style={{
        height,
        maxWidth,
        borderRadius,
        backgroundColor,
        flex: 1,
        display: "flex",
        ...props.style,
      }}
      {...props}
    />
  );
}
