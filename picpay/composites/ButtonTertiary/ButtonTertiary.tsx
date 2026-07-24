import { Cashback, ChevronRight } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Link } from "../../../src/components/primitives/Link";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";
import { IButtonTertiary } from "./types";
export * from "./types";

/**
 * ButtonTertiary
 * @example
 * <ButtonTertiary
      iconLeft= {true}
      hasIconRight= {true}
      href= ""
      disabled= {false}>
      {children}
 * </ButtonTertiary>

   @children atributo do tipo React.Node.
   @iconLeft atributo do tipo boolean para adicionar um icone a esquerda.
 * @hasIconRight atributo do tipo boolean para adicionar um icone a direita.
 * @disabled atributo do tipo boolean desabilitar o botão.
 * @returns retorna um JSX.Element.
 */

export function ButtonTertiary({
  className,
  dataComponent = "ButtonTertiary",
  children,
  iconLeft,
  hasIconRight,
  disabled,
  href,
  dataTestId,
  ...props
}: IButtonTertiary) {
  const inpectClassName = classNames(
    "ButtonTertiary-Picpay",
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
          {iconLeft && <Cashback.Web height={20} width={20} fill="#333333" />}
          <Text className="ds-text">{children}</Text>
          {hasIconRight && (
            <ChevronRight.Web width={15} height={15} fill="#333333" />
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
      {iconLeft && <Cashback.Web height={20} width={20} fill="#333333" />}
      <Text className="ds-text">{children}</Text>
      {hasIconRight && (
        <ChevronRight.Web width={15} height={15} fill="#333333" />
      )}
    </Button>
  );
}
