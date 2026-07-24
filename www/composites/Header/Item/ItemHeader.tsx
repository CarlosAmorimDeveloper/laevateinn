import classNames from "classnames";
import { Box } from "../../../../src/components/primitives/Box";
import { Text } from "../../../../src/components/primitives/Text";
import "./styles.less";
import { IItemHeader } from "./types";

export function ItemHeader({
  className,
  dataComponent = "ItemHeader",
  title,
  children,
  dataTestId,
}: IItemHeader) {
  const inpectClassName = classNames("ItemHeader", className);

  return (
    <Box
      data-component={dataComponent}
      className={inpectClassName}
      data-testid={dataTestId}
    >
      <Text className="ds-header-title">{title}</Text>
      <Box className="ds-diviser" />
      {children}
    </Box>
  );
}
