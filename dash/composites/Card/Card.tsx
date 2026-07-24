import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import "./styles.less";
import { ICard } from "./types";
export * from "./types";

/**
 * Card
 * @example
 *   <Card>
        <Label title="Documentos" description="Perfil Arrojado" />
      </Card>
 * @param padding distancia do children em relação ao card.
 * @returns retorna um JSX.Element.
 */

export function Card({
  className,
  dataComponent = "Card",
  dataTestId,
  children,
}: ICard) {
  const inspectClassName = classNames("Card-Dash", className);
  return (
    <Box
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
    >
      {children}
    </Box>
  );
}
