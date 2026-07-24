import { ChevronRight } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IAccountMenuItem } from "./types";
export * from "./types";
/**
 * AccountMenuItem
 * @example
 *   <AccountMenuItem
        href={"https://"}
        title="Perfil de investidor"
        description="Arrojado"
        colorDescription="#11C76F"
        iconLeft=<CurrencyUnion.Web height={20} width={20} fill="#238662" />
    />
 * @param title atributo do tipo string.
 * @param colorDescription cor para a descrição.
 * @param iconLeft renderiza o icone a esquerda.
 * @returns retorna um JSX.Element.
 */

export function AccountMenuItem({
  className,
  colorDescription = "#717171",
  dataComponent = "AccountMenuItem",
  description,
  iconLeft,
  href,
  title,
  dataTestId,
}: IAccountMenuItem) {
  const inspectClassName = classNames("AccountMenuItem-Picpay", className);

  return (
    <Box
      data-component={dataComponent}
      className={inspectClassName}
      data-testid={dataTestId}
    >
      <Box className="ds-section-left">
        {iconLeft && <Box className="ds-icon-left">{iconLeft}</Box>}
        <Box className="ds-texts">
          <Text className="ds-title">{title}</Text>
          <Text className="ds-description" style={{ color: colorDescription }}>
            {description}
          </Text>
        </Box>
      </Box>
      <ChevronRight.Web height={13} width={8} fill="#717171" />
    </Box>
  );
}
