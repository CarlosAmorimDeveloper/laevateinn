import { ArrowRightMonotalic, FlagBr, FlagUs } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IConversionOfValues } from "./types";
export * from "./types";

/**
 * ConversionOfValues
 * @example
 *   <ConversionOfValues
       href= ""
       title= "Transferir para a Gringa"
       description= "Converta sua grana de real para dólar"
       iconLeft= {<FlagBr.Web />}
       iconRight= {<FlagUs.Web />}
       iconCenter= {<ArrowRightMonotalic.Web width={32} height={24} fill="#00CB00"/>}
       countryLeft= "BRL"
       coinLeft= "Real"
       countryRight= "USD"
       coinRight= "Dólar"
       onClick= {() => alert("Click")}
    />
 * @param href atributo do tipo string.
 * @param title atributo do tipo string, renderiza o título do header.
 * @param description atributo do tipo string, renderiza a descrição do footer.
 * @param iconLeft atributo do tipo ReactNode, renderize o ícone a esquerda.
 * @param iconRight atributo do tipo ReactNode, renderize o ícone a direita.
 * @param iconCenter atributo do tipo ReactNode, renderize o ícone do meio.
 * @param countryLeft atributo do tipo string para o país .
 * @param coinLeft atributo do tipo string que recebe a moeda do país.
 * @param countryRight atributo do tipo string para o país .
 * @param coinRight atributo do tipo string que recebe a moeda do país.
 * @param onClick atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function ConversionOfValues({
  dataComponent = "ConversionOfValues",
  className,
  href = "",
  title,
  description,
  iconLeft = <FlagBr.Web width={24} height={16} />,
  iconRight = <FlagUs.Web width={24} height={16} />,
  iconCenter = (
    <ArrowRightMonotalic.Web width={32} height={24} fill="#00CB00" />
  ),
  countryLeft,
  coinLeft,
  countryRight,
  coinRight,
  onClick,
  dataTestId,
}: IConversionOfValues) {
  const inspectClassName = classNames("ConversionOfValues-Phoenix", className);
  return (
    <Box
      className={inspectClassName}
      data-component={dataComponent}
      dataTestId={dataTestId}
    >
      <Text className="ds-title-header">{title}</Text>
      <Link className="ds-box-conversion" href={href} onClick={onClick}>
        <Box className="ds-conversion-icon">
          <Box className="ds-icon-left">{iconLeft}</Box>
          <Box>
            <Text className="ds-description-conversion-br">
              {countryLeft}
              <p className="ds-subtitle-coin">{coinLeft}</p>
            </Text>
          </Box>
        </Box>
        <Box>{iconCenter}</Box>
        <Box className="ds-conversion-icon">
          <Box className="ds-icon-right">{iconRight}</Box>
          <Box>
            <Text className="ds-description-conversion-us">
              {countryRight}
              <p className="ds-subtitle-coin">{coinRight}</p>
            </Text>
          </Box>
        </Box>
      </Link>
      <Text className="ds-text-footer">{description}</Text>
    </Box>
  );
}
