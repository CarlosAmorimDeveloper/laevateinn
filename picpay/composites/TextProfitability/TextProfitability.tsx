import { PointerDown, PointerUp } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { ITextProfitability } from "./types";
export * from "./types";

/**
 * TextProfitability
 * @example
 *   <TextProfitability
 *    loading={false}
      title={"Investimentos em dólar"}
      currency={"R$"}
      value={"-2,332.79"}
 *  />
 * @returns retorna um JSX.Element.
 */

export function TextProfitability({
  currency,
  title,
  value = "",
  loading,
  sensitiveInfo,
  className,
  dataTestId,
  dataComponent = "TextProfitability",
}: ITextProfitability) {
  const isNegative = value[0] === "-";

  const inspectClassName = classNames(
    "TextProfitability-Picpay",
    {
      up: !isNegative,
      down: isNegative,
    },
    className
  );

  const renderPointer = useCallback((isNegative: boolean) => {
    if (isNegative) {
      return <PointerDown.Web height={4} width={8} fill="#e62320" />;
    }
    return <PointerUp.Web height={4} width={8} fill="#238662" />;
  }, []);

  const renderContent = useCallback(() => {
    return (
      <Box
        className={inspectClassName}
        data-testid={dataTestId}
        data-component={dataComponent}
      >
        {Boolean(title) && <Text className="ds-sub-title">{title}</Text>}
        {loading && <Skeleton width={80} height={18} />}
        {!loading && (
          <Box className="ds-value">
            {Boolean(currency && !sensitiveInfo) && (
              <Text className={"ds-profitability-value"}>{currency}</Text>
            )}
            {Boolean(value && sensitiveInfo) ? (
              <Box className="ds-sensitive-info-box">
                <SensitiveInfo
                  className="ds-sensitive-info"
                  backgroundColor={isNegative ? "#e62320" : "#238662"}
                />
              </Box>
            ) : (
              <Text className={"ds-profitability-value"}>{value}</Text>
            )}
            {!sensitiveInfo && (
              <Box className="ds-icon-content">{renderPointer(isNegative)}</Box>
            )}
          </Box>
        )}
      </Box>
    );
  }, [
    currency,
    dataComponent,
    dataTestId,
    inspectClassName,
    isNegative,
    loading,
    renderPointer,
    sensitiveInfo,
    title,
    value,
  ]);

  return renderContent();
}
