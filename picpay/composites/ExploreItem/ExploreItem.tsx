import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IExploreItem } from "./types";
export * from "./types";

/**
 * Box
 * @example
 *   <ExploreItem
 *    icon={<FlagSquareBr.Web height={24} width={24} />}
      title={`Bolsa Gringa`}
 *  />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */

export function ExploreItem({
  icon,
  onClick,
  title,
  dataComponent = "ExploreItem",
  dataTestId,
  loading,
}: IExploreItem) {
  const inspectClassName = classNames("ExploreItem-Picpay");

  if (loading) {
    return (
      <Box className={inspectClassName} data-testid={dataTestId}>
        <Skeleton width={76} height={76} borderRadius={12} />
      </Box>
    );
  }

  return (
    <Box
      className={inspectClassName}
      data-testid={dataTestId}
      data-component={dataComponent}
    >
      <Box
        className="ds-inside-icon"
        data-testid="explore-item-click"
        onClick={onClick}
      >
        {Boolean(icon) && icon}
      </Box>
      <Text className="ds-title">{title}</Text>
    </Box>
  );
}
