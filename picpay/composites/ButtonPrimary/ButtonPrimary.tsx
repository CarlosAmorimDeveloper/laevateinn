import { ChevronRight } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";
import { IButtonPrimary } from "./types";
export * from "./types";

/**
 * ButtonPrimary
 * @example
 * <ButtonPrimary>
      Conteúdo dentro
  </ButtonPrimary>
   @iconLeft renderiza um icone a esquerda.
 * @hasIconRight tipo boolean para adicionar um icone (seta) a direita.
 * @theme 'light' | 'dark'.
 * @region 'br' | 'us'.
 * @returns retorna um JSX.Element.
 */

export function ButtonPrimary({
  className,
  dataComponent = "ButtonPrimary",
  children,
  iconLeft,
  hasIconRight,
  disabled,
  theme = "light",
  region = "br",
  href,
  dataTestId,
  ...props
}: IButtonPrimary) {
  const inpectClassName = classNames(
    "ButtonPrimary-Picpay",
    { disabled },
    theme,
    region,
    className
  );

  if (href && !disabled) {
    return (
      <Link href={href} data-testid={dataTestId}>
        <Button
          disabled={disabled}
          data-component={dataComponent}
          className={inpectClassName}
          {...props}
        >
          {Boolean(iconLeft) && <Box className="ds-icon-left">{iconLeft}</Box>}
          <Text>{children}</Text>
          {hasIconRight && (
            <ChevronRight.Web
              className="ds-chevron-icon"
              fill="#F5F5F5"
              width={6}
              height={9}
            />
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
      {Boolean(iconLeft) && <Box className="ds-icon-left">{iconLeft}</Box>}
      <Text>{children}</Text>
      {hasIconRight && (
        <ChevronRight.Web
          className="ds-chevron-icon"
          fill="#F5F5F5"
          width={6}
          height={9}
        />
      )}
    </Button>
  );
}
