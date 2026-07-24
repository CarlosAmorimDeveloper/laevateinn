import { PointerDown, PointerUp } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import { ProgressBar } from "../ProgressBar";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { IProfitability } from "./types";
export * from "./types";

/**
 * Profitability
 * @example
 *   <Profitability
      loading={false}
      sensitiveInfo={false}
      value=70
      percentageVariation="0.03%"
      priceVariation="-0.64"
      period="Hoje"
    />
 * @param loading atributo do tipo boolean.
 * @param sensitiveInfo atributo do tipo boolean.
 * @param period atributo do tipo string.
 * @param priceVariation atributo do tipo string.
 * @param percentageVariation atributo do tipo string.
 * @param value atributo do tipo string ou number para o progress bar.
 * @returns retorna um JSX.Element.
 */

export function Profitability({
  className,
  dataComponent = "Profitability",
  loading = false,
  percentageVariation,
  period,
  priceVariation = "",
  sensitiveInfo,
  value,
  dataTestId,
}: IProfitability) {
  const isNegative = priceVariation[0] === "-";

  const inspectClassName = classNames(
    "Profitability-Picpay",
    { loading, isNegative: isNegative },
    className
  );

  const renderPointer = useCallback((isNegative: boolean) => {
    if (isNegative) {
      return <PointerDown.Web height={4} width={8} fill="#e62320" />;
    }
    return <PointerUp.Web height={4} width={8} fill="#238662" />;
  }, []);

  const renderContent = useCallback(
    (loading: boolean) => {
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          {!loading && (
            <Box className="ds-upside-wrapper">
              {Boolean(priceVariation) && (
                <>
                  {sensitiveInfo ? (
                    <Box className="ds-sensitive-info">
                      <SensitiveInfo />
                    </Box>
                  ) : (
                    <Text className="ds-price-variation">{priceVariation}</Text>
                  )}
                </>
              )}
              <Box className="ds-icon-wrapper">
                {Boolean(percentageVariation) && (
                  <>
                    {sensitiveInfo ? (
                      <Box className="ds-sensitive-info">
                        <SensitiveInfo />
                      </Box>
                    ) : (
                      <>
                        <Box className="ds-upside-icon">
                          {renderPointer(isNegative)}
                        </Box>

                        <Text className="ds-percent-variation">
                          {percentageVariation}
                        </Text>
                      </>
                    )}
                  </>
                )}
              </Box>
            </Box>
          )}
          <ProgressBar
            loading={loading}
            value={value}
            barColor={isNegative ? "#e62320" : "#238662"}
          />
          {!loading && Boolean(period) && (
            <Text className="ds-period-label">{period}</Text>
          )}
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      isNegative,
      percentageVariation,
      period,
      priceVariation,
      renderPointer,
      sensitiveInfo,
      value,
    ]
  );

  return renderContent(loading);
}
