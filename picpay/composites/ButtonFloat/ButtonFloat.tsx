import { Menu } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Button } from "../Button/Button";
import "./styles.less";
import { IButtonFloat } from "./types";
export * from "./types";

/**
 * ButtonFloat
 * @example
 * <ButtonFloat>
      Conteúdo dentro
  </ButtonFloat>
 * @returns retorna um JSX.Element.
 */

export function ButtonFloat({
  className,
  dataComponent = "ButtonFloat",
  children,
  disabled,
  icon = <Menu.Web fill="#FFF" width={24} height={24} />,
  dataTestId,
  ...props
}: IButtonFloat) {
  const inpectClassName = classNames(
    "ButtonFloat-Picpay",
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
      {icon}
    </Button>
  );
}
