import {
  ArrowDownMonotalic,
  ArrowUpMonotalic,
  CurrencyBr,
  CurrencyUs,
} from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { Region } from "../../../types/region";
import "./styles.less";
import { IActiveBannerItemFooter } from "./types";
export * from "./types";

/**
 * ActiveBannerItemFooter
 * @example
 *   <ActiveBannerItemFooter
        ticker="JBSS3"
        companyName="JBS S.A"
        price="36,63"
        percent="1,64"
        variation="-0,35"
        loading={false}
        currency="br"
    />

 * @param companyName atributo do tipo string.
 * @param currency atributo do tipo Region. Valores: 'br' | 'us'.
 * @param loading atributo do tipo boolean
 * @param percent atributo do tipo string.
 * @param price atributo do tipo string.
 * @param ticker atributo do tipo string.
 * @param variation atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ActiveBannerItemFooter({
  className,
  companyName,
  currency = "br",
  dataComponent = "ActiveBannerItemFooter",
  loading = false,
  percent,
  price,
  ticker,
  variation,
  dataTestId,
}: IActiveBannerItemFooter) {
  const isNegative = variation && variation[0] === "-";
  const isPositive = variation && variation[0] === "+";

  const inspectClassName = classNames(
    "ActiveBannerItemFooter-Phoenix",
    { loading, isNegative: isNegative, isPositive: isPositive },
    className
  );

  const checkCurrency = useCallback((currency?: Region) => {
    if (currency === "br") {
      return (
        <Box>
          <CurrencyBr.Web
            height={40}
            width={40}
            className="ds-active-banner-item-footer-currency-icon"
          />
        </Box>
      );
    } else {
      return (
        <Box>
          <CurrencyUs.Web
            height={40}
            width={40}
            className="ds-active-banner-item-footer-currency-icon"
          />
        </Box>
      );
    }
  }, []);

  const renderIconVariation = useCallback(
    (isNegative: boolean | "" | undefined) => {
      if (isNegative) {
        return (
          <Box className="ds-active-banner-item-footer-arrow-icon-wrapper ">
            <ArrowDownMonotalic.Web
              fill="#8A1B08"
              height={12}
              width={12}
              className="ds-active-banner-item-footer-arrow-icon "
            />
          </Box>
        );
      } else {
        return (
          <Box className="ds-active-banner-item-footer-arrow-icon-wrapper ">
            <ArrowUpMonotalic.Web
              fill="#007800"
              height={12}
              width={12}
              className="ds-active-banner-item-footer-arrow-icon "
            />
          </Box>
        );
      }
    },
    []
  );

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Skeleton className="ds-active-banner-item-footer-bottom-skeleton-name" />
          <Box className="ds-active-banner-item-footer-bottom-skeleton-values-wrapper">
            <Skeleton className="ds-active-banner-item-footer-bottom-skeleton-values" />
          </Box>
        </Box>
      );
    }
    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
      >
        <Box className="ds-active-banner-item-footer-ticker-wrapper">
          <Text className="ds-active-banner-item-footer-ticker">
            {Boolean(ticker) && ticker}
          </Text>
        </Box>
        <Text className="ds-active-banner-item-footer-bottom-company ">
          {Boolean(companyName) && companyName}
        </Text>
        <Box className="ds-active-banner-item-footer-bottom-wrapper ">
          {currency && price && checkCurrency(currency)}
          <Box className="ds-active-banner-item-footer-bottom-values-wrapper">
            <Text className="ds-active-banner-item-footer-bottom-value">
              {Boolean(price) && price}
            </Text>
            <Box className="ds-active-banner-item-footer-bottom-percentage-wrapper ">
              {Boolean(variation) && (
                <Text className="ds-active-banner-item-footer-bottom-percentage variation">
                  {variation}
                </Text>
              )}
              {percent && (
                <Text className="ds-active-banner-item-footer-bottom-percentage">
                  ({percent}%)
                </Text>
              )}
              {Boolean(variation) && renderIconVariation(isNegative)}
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }, [
    checkCurrency,
    companyName,
    currency,
    dataComponent,
    dataTestId,
    inspectClassName,
    isNegative,
    loading,
    percent,
    price,
    renderIconVariation,
    ticker,
    variation,
  ]);

  return renderContent();
}
