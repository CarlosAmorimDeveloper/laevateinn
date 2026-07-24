import { CurrencyBr, CurrencyUs } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";

import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ITariffSwiper } from "./types";
export * from "./types";

/**
 * TariffSwiper
 * @example
 *   <TariffSwiper
       loading={false}
       title="Tarifa de corretagem"
       value="0,00"
       icon={<Exchange.Web fill="#000" height={32} width={32} />}
       isSmaller={false}
       region='br'
    />
 * @param icon atributo do tipo JSX.Element.
 * @param id atributo do tipo string ou number.
 * @param isSmaller atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @param region atributo do tipo Region. Valores: 'br' | 'us'.
 * @param title atributo do tipo string.
 * @param value atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function TariffSwiper({
  className,
  dataComponent = "TariffSwiper",
  icon,
  id,
  isSmaller,
  loading = false,
  region = "br",
  title,
  value,
  dataTestId,
}: ITariffSwiper) {
  const inspectClassName = classNames(
    "TariffSwiper-Institutional",
    { loading, isSmaller: isSmaller },
    className
  );

  const checkCurrency = (currency: "br" | "us") => {
    if (currency === "us") {
      return <CurrencyUs.Web fill="#000" height={34} width={34} />;
    }
    return <CurrencyBr.Web fill="#000" height={34} width={34} />;
  };

  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-tariff-loading" />
          </Box>
        );
      }

      return (
        <Box
          key={id}
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-tariff-title-wrapper">
            <Box className="ds-tariff-icon-wrapper">{icon}</Box>
            <Text className="ds-tariff-swiper-title">
              {Boolean(title) && title}
            </Text>
          </Box>
          <Box className="ds-tariff-value-wrapper">
            <Box className="ds-tariff-icon-wrapper">
              {checkCurrency(region)}
            </Box>
            <Text className="ds-tariff-swiper-value">
              {Boolean(value) && value}
            </Text>
          </Box>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      icon,
      id,
      inspectClassName,
      region,
      title,
      value,
    ]
  );

  return renderContent(loading);
}
