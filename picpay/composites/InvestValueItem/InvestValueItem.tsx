import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IInvestValueItem } from "./types";
export * from "./types";

/**
 * Box
 * @example
 *   <InvestValueItem
 *    title={"R$ 10"} />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */

export function InvestValueItem({ title, dataTestId }: IInvestValueItem) {
  const inspectClassName = classNames("InvestValueItem-Picpay");
  return (
    <Box className={inspectClassName} data-testid={dataTestId}>
      <Text>{title}</Text>
    </Box>
  );
}
