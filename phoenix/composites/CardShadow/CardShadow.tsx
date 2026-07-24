import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import "./styles.less";
import { ICardShadow } from "./types";
export * from "./types";

/**
 * CardShadow
 * @example
 *   <CardShadow>
        <Label title="Documentos" description="Perfil Arrojado" />
      </CardShadow>
 * @returns retorna um JSX.Element.
 */

export function CardShadow({
  className,
  dataComponent = "CardShadow",
  children,
  height,
  width,
  boxShadow,
  dataTestId,
  ...props
}: ICardShadow) {
  const inspectClassName = classNames("CardShadow-Phoenix", className);
  return (
    <Box
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
      style={{ width: width, height: height, boxShadow: boxShadow }}
      {...props}
    >
      {children}
    </Box>
  );
}
