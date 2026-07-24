import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Tariff, TariffBlack } from "../../Icons";
import "./styles.less";
import { ITariffText } from "./types";
export * from "./types";

/**
 * TariffText
 * @example
 *   <TariffText
      loading
    />
 * @param loading atributo do tipo boolean
 * @param tariffIconMobile atributo do tipo string.
 * @param tariffIconWeb atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function TariffText({
  loading = false,
  dataComponent = "TariffText",
  className,
  tariffIconMobile = Tariff,
  tariffIconWeb = TariffBlack,
  dataTestId,
}: ITariffText) {
  const inspectClassName = classNames(
    "TariffText-Institutional",
    { loading },
    className
  );

  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Image src={tariffIconMobile} className="ds-tariff-image" />
          <Image src={tariffIconWeb} className="ds-tariff-black-image" />
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      tariffIconMobile,
      tariffIconWeb,
    ]
  );

  return renderContent(loading);
}
