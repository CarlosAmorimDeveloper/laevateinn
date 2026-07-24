import { ChevronRight } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Link } from "../../../src/components/primitives/Link";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";
import { IButtonSecondary } from "./types";
export * from "./types";

/**
 * ButtonSecondary
 * @example
 * <ButtonSecondary
 *   iconLeft={Books}
 *   hasIconRight>
        Conteúdo dentro
  </ButtonSecondary>
 * @iconLeft renderiza um icone a esquerda.
 * @hasIconRight tipo boolean para adicionar um icone (seta) a direita.
 * @returns retorna um JSX.Element.
 */

export function ButtonSecondary({
  className,
  dataComponent = "ButtonSecondary",
  children,
  iconLeft,
  hasIconRight,
  disabled,
  href,
  dataTestId,
  ...props
}: IButtonSecondary) {
  const inpectClassName = classNames(
    "ButtonSecondary-Picpay",
    { disabled },
    className
  );

  if (href && !disabled) {
    return (
      <Link href={href} data-testid={dataTestId}>
        <Button
          data-component={dataComponent}
          className={inpectClassName}
          disabled={disabled}
          {...props}
        >
          {Boolean(iconLeft) && iconLeft}
          <Text>{children}</Text>
          {hasIconRight && (
            <ChevronRight.Web fill="#000" width={6} height={9} />
          )}
        </Button>
      </Link>
    );
  }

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
      {hasIconRight && <ChevronRight.Web fill="#000" width={6} height={9} />}
    </Button>
  );
}
