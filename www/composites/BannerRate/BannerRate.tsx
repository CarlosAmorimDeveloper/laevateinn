import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Tariff, TariffBlack } from "../../Icons";
import { TariffSwiper } from "../TariffSwiper/TariffSwiper";
import { TariffText } from "../TariffText";
import { BannerRateData } from "./data";
import "./styles.less";
import { IBannerRate } from "./types";
export * from "./data";
export * from "./types";

/**
 * BannerRate
 * @example
 *   <BannerRate
      loading={false}
      tariffCardData={BannerRateData}
      title="Aqui a tarifa é zero de verdade!"
      tariffIconMobile={Tariff}
      tariffIconWeb={TariffBlack}
    />
 * @param loading atributo do tipo boolean
 * @param tariffCardData atributo do tipo ITariffSwiper[].
 * @param tariffIconMobile atributo do tipo string.
 * @param tariffIconWeb atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function BannerRate({
  className,
  dataComponent = "BannerRate",
  loading = false,
  tariffIconMobile = Tariff,
  tariffIconWeb = TariffBlack,
  tariffCardData = BannerRateData,
  dataTestId,
}: IBannerRate) {
  const inspectClassName = classNames(
    "BannerRate-Institutional",
    { loading },
    className
  );

  const renderContent = useCallback(() => {
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
      >
        <Box className="ds-banner-tariff-text-wrapper">
          <TariffText
            tariffIconMobile={tariffIconMobile}
            tariffIconWeb={tariffIconWeb}
          />
        </Box>
        <Box className="ds-banner-tariff-swiper-wrapper">
          {tariffCardData.map((item, index) => (
            <TariffSwiper
              key={`${item.id} + ${index}`}
              loading={loading}
              {...item}
              className="ds-banner-tariff-card"
            />
          ))}
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    inspectClassName,
    loading,
    tariffCardData,
    tariffIconMobile,
    tariffIconWeb,
  ]);

  return renderContent();
}
