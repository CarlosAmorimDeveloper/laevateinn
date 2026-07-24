import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import { ITextDayVariation } from "./types";

import {
  ArrowDownMonotalic,
  ArrowUpMonotalic,
  CurrencyBr,
  CurrencyUs,
} from "@laevateinn/temple/liga";
import { useCallback } from "react";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Region } from "../../../types/region";
import { SensitiveInfo } from "../../composites/SensitiveInfo";
import "./styles.less";
export * from "./types";

/**
 * TextDayVariation
 * @example
 *   <TextDayVariation
 *    loading=false
      percentage="-0,05"
      value="R$ 1,00"
      sensitiveInfo={false}
      variation="+0,35"
      hasIndicator={true}
      hasCurrencyIcon={true}
      currency='br'
      spacing={0}
 *   />
 * @param hasIndicator atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @param percentage atributo do tipo string.
 * @param sensitiveInfo atributo do tipo boolean.
 * @param spacing atributo do tipo string ou number.
 * @param value atributo do tipo string.
 * @param variation atributo do tipo string.
 * @param hasCurrencyIcon atributo do tipo boolean.
 * @param currency atributo do tipo Region. Valores: 'br' | 'us'.
 * @returns retorna um JSX.Element.
 */
export function TextDayVariation({
  className,
  hasCurrencyIcon,
  currency,
  hasIndicator = true,
  loading,
  percentage,
  sensitiveInfo,
  spacing = 8,
  value,
  variation,
  dataTestId,
}: ITextDayVariation) {
  const isNegative = percentage[0] === "-" || variation[0] === "-";

  const inspectClassName = classNames(
    "TextDayVariation-Phoenix",
    {
      loading,
      isNegative: isNegative,
      sensitiveInfo: sensitiveInfo,
      hasCurrencyIcon: hasCurrencyIcon,
    },
    className
  );

  const checkCurrency = useCallback((currency?: Region) => {
    if (currency === "br") {
      return (
        <Box>
          <CurrencyBr.Web
            height={38}
            width={38}
            className="ds-day-variation-currency-icon"
          />
        </Box>
      );
    } else {
      return (
        <Box data-testid="text-day-variation-currency-us">
          <CurrencyUs.Web
            height={38}
            width={38}
            className="ds-day-variation-currency-icon"
          />
        </Box>
      );
    }
  }, []);

  const renderArrow = useCallback(() => {
    if (sensitiveInfo || loading) {
      return null;
    }
    if (isNegative) {
      return (
        <ArrowDownMonotalic.Web
          height={12}
          width={12}
          fill="#8a1b08"
          className="ds-arrow-icon"
        />
      );
    }
    return (
      <ArrowUpMonotalic.Web
        height={12}
        width={12}
        fill="#238662"
        className="ds-arrow-icon"
      />
    );
  }, [isNegative, loading, sensitiveInfo]);

  const renderValue = useCallback(
    (
      value: string,
      hasCurrencyIcon?: boolean,
      currency?: Region,
      sensitiveInfo?: boolean
    ) => {
      if (sensitiveInfo) {
        return (
          <Box className="ds-sensitive-value-wrapper ">
            <SensitiveInfo maxWidth={70} />
          </Box>
        );
      }
      return (
        <Box className="ds-day-variation-currency ">
          {hasCurrencyIcon && checkCurrency(currency)}
          <Text className="ds-price">{value}</Text>
        </Box>
      );
    },
    [checkCurrency]
  );

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box className={inspectClassName} data-testid={dataTestId}>
          <Skeleton width={70} height={18} borderRadius={4} />
          <Box style={{ marginTop: spacing }}>
            <Skeleton width={75} height={18} borderRadius={4} />
          </Box>
        </Box>
      );
    }
    return (
      <Box className={inspectClassName} data-testid={dataTestId}>
        {renderValue(value, hasCurrencyIcon, currency, sensitiveInfo)}
        <Box className="ds-day-wrapper" style={{ marginTop: spacing }}>
          {hasIndicator && renderArrow()}
          <Box className="ds-variation-container">
            {Boolean(variation) && !sensitiveInfo && (
              <Text className="ds-day-variation">{variation}</Text>
            )}
            {Boolean(percentage) && !sensitiveInfo && (
              <Text className="ds-day-variation">({percentage}%)</Text>
            )}
          </Box>
        </Box>
      </Box>
    );
  }, [
    currency,
    dataTestId,
    hasCurrencyIcon,
    hasIndicator,
    inspectClassName,
    loading,
    percentage,
    renderArrow,
    renderValue,
    sensitiveInfo,
    spacing,
    value,
    variation,
  ]);

  return renderContent();
}
