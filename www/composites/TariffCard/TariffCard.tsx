import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import "./styles.less";
import { ITariffCard } from "./types";
export * from "./types";

/**
 * TariffCard
 * @example
 * <TariffCard
 *  titleChildren={
        <>
          <Text>
            • Corretagem nas negociações na Bolsa Brazuca realizadas pelo app
          </Text>
          <Text>• Abertura de conta Liga</Text>
          <Text>• Custódia dos ativos Brazuca</Text>
          <Text>• Saque conta Liga </Text>
        </>
    }
    taxChildren={
        <Text>
          É <br />
          ZERO
        </Text>
    }
    icon={ThreeCoins}
 * />
 * @param titleChildren atributo do tipo ReactNode.
 * @param taxChildren atributo do tipo ReactNode.
 * @param icon referência uma image.
 * @returns retorna um JSX.Element.
 */

export function TariffCard({
  className,
  dataComponent = "TariffCard",
  icon,
  titleChildren,
  taxChildren,
  imgLoading = "eager",
  alt = "",
}: ITariffCard) {
  const inpectClassName = classNames("TariffCard-Institutional", className);
  return (
    <Box data-component={dataComponent} className={inpectClassName}>
      <Box className="ds-section">{titleChildren}</Box>
      <Box className="ds-section color">
        {taxChildren}
        <Image src={icon} loading={imgLoading} alt={alt} />
      </Box>
    </Box>
  );
}
