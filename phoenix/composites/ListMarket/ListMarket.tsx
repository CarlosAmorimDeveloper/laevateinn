import { FIIs } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IListMarket } from "./types";
export * from "./types";
/**
 * ListMarket
 * @example
 *    <ListMarket
        iconName={iconName}
        title="Flls"
        description="Fundos imobiliarios"
        onClick= {() => alert("Click")}
      />
 * @param iconName atributo do tipo string que renderiza uma Ilustração de Imagem.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param onClick atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function ListMarket({
  dataComponent = "ListMarket",
  className,
  iconName = FIIs.Outline,
  title,
  description,
  href = "",
  onClick = () => {},
  dataTestId,
}: IListMarket) {
  const inspectClassName = classNames("ListMarket-Phoenix", className);
  return (
    <Link
      className={inspectClassName}
      data-component={dataComponent}
      onClick={onClick}
      href={href}
      dataTestId={dataTestId}
    >
      <Box className="ds-icon-listmarket">
        <Image src={iconName} height={100} width={120} />
      </Box>
      <Box className="ds-text-information">
        <Text className="ds-title">{title}</Text>
        <Text className="ds-description">{description}</Text>
      </Box>
    </Link>
  );
}
