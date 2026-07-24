import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { IItemMenu } from "./types";
export * from "./types";

/**
 * Box
 * @example
 *   <ItemMenu
 *    selected={true}
      title="Maiores altas"
      region="br"
      loading={false}
 *   />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */

export function ItemMenu({
  selected,
  title,
  onClick,
  region,
  dataTestId,
  loading,
}: IItemMenu) {
  const inspectClassName = classNames("ItemMenu-Picpay", { loading });
  const selectedClassName = classNames("indicator", {
    selected,
    us: region === "us",
    br: region === "br",
  });

  if (loading) {
    return (
      <Box className={inspectClassName} data-testid={dataTestId}>
        <Skeleton className="item-menu-title-skeleton" />
        <Skeleton className="item-menu-line-skeleton" />
      </Box>
    );
  }

  return (
    <Box
      onClick={onClick}
      className={inspectClassName}
      data-testid={dataTestId}
    >
      <Text>{title}</Text>
      <Box className={selectedClassName} />
    </Box>
  );
}
