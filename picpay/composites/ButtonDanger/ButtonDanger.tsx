import { ChevronRight } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";
import { IButtonDanger } from "./types";
export * from "./types";

/**
 * ButtonDanger
 * @example
 * <ButtonDanger
 *   iconLeft=<DangerOutline.Web fill="#fff" height={20} width={20} />
 *   hasIconRight>
      Conteúdo dentro
  </ButtonDanger>
   @iconLeft renderiza um icone a esquerda.
 * @hasIconRight tipo boolean para adicionar um icone (seta) a direita.
 * @returns retorna um JSX.Element.
 */

export function ButtonDanger({
  className,
  dataComponent = "ButtonDanger",
  children,
  iconLeft,
  hasIconRight,
  disabled,
  dataTestId,
  ...props
}: IButtonDanger) {
  const inpectClassName = classNames(
    "ButtonDanger-Picpay",
    { disabled },
    className
  );

  return (
    <Button
      data-component={dataComponent}
      className={inpectClassName}
      disabled={disabled}
      data-testid={dataTestId}
      {...props}
    >
      {Boolean(iconLeft) && iconLeft}
      <Text>{children}</Text>
      {hasIconRight && <ChevronRight.Web fill="#fff" width={6} height={9} />}
    </Button>
  );
}
