import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IInformativeInvestmentsCard } from "./types";
export * from "./types";

/**
 * Button
 * @example
 *  <InformativeInvestmentsCard
      title="Ações"
      description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      icon={InvestmentsStock}
    />
 * @param title.
 * @param description.
 * @param icon renderiza o icone principal.
 * @returns retorna um JSX.Element.
 */
export function InformativeInvestmentsCard({
  dataComponent = "InformativeInvestmentsCard",
  className,
  description,
  icon,
  children,
  title,
  dataTestId,
}: IInformativeInvestmentsCard) {
  const inpectClassName = classNames(
    "InformativeInvestmentsCard-Institutional",
    className
  );
  return (
    <Box
      data-component={dataComponent}
      className={inpectClassName}
      dataTestId={dataTestId}
    >
      <Image src={icon} className="ds-icon" />
      <h3 className="ds-title">{title}</h3>
      <Text className="ds-description">{description}</Text>
      {children}
    </Box>
  );
}
