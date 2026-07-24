import classNames from "classnames";
import { Box } from "../../../../src/components/primitives/Box";
import { Text } from "../../../../src/components/primitives/Text";
import "./styles.less";
import { IChildrenTariffExpandable } from "./types";
export * from "./types";

/**
 * ChildrenTariffExpandable
 * @example *
      <ChildrenTariffExpandable
        title="Lote Padrão (100)"
        description="Taxa Zero"
        condition="*Com isenção de ganhos até R$ 20.000"

      />

 * @param title titulo em negrito.
 * @param description informativo sobre o assunto.
 * @returns retorna um JSX.Element.
 */
export function ChildrenTariffExpandable({
  dataComponent = "ChildrenTariffExpandable",
  className,
  description,
  condition,
  title,
}: IChildrenTariffExpandable) {
  const inpectClassName = classNames("ChildrenTariffExpandable", className);
  return (
    <Box data-component={dataComponent} className={inpectClassName}>
      <h4 className="ds-title">{title}</h4>
      <Text className="ds-description">{description}</Text>
      <Text className="ds-condition">{condition}</Text>
    </Box>
  );
}
