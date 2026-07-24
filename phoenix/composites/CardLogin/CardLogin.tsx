import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import "./styles.less";
import { ICardLogin } from "./types";
export * from "./types";

/**
 * CardLogin
 * @example
 *   <CardLogin>
      <Heading
        title="Entrar"
        themeMode="dark"
        titleAlign="start"
        titleFontSize={28}
        description="Para fazer login, informe o seu e-mail"
        descriptionAlign="start"
        descriptionFontSize={20}
        textSpacing={8}
      />
 * </CardLogin>
 * @param children atributo do tipo ReactNode.
 * @returns retorna um JSX.Element.
 */

export function CardLogin({
  className,
  children,
  dataComponent = "CardLogin",
  dataTestId,
}: ICardLogin) {
  const inspectClassName = classNames("CardLogin-Phoenix", className);
  const renderContent = useCallback(() => {
    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
      >
        {children}
      </Box>
    );
  }, [children, dataComponent, dataTestId, inspectClassName]);

  return renderContent();
}
