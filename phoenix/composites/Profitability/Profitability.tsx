import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { IProfitability } from "./types";
export * from "./types";

/**
 * Profitability
 * @example
 *   <Profitability
      loading={false}
      onBlur={false}
      percentage="0.03%"
      period="Hoje"
      sensitiveInfoVisible={false}
      value="70"
    />
 * @param loading atributo do tipo boolean.
 * @param onBlur atributo do tipo boolean.
 * @param percentage atributo do tipo string.
 * @param period atributo do tipo string.
 * @param sensitiveInfoVisible atributo do tipo boolean.
 * @param value atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function Profitability({
  className,
  dataComponent = "Profitability",
  loading = false,
  onBlur,
  percentage,
  period,
  sensitiveInfoVisible,
  value,
  dataTestId,
}: IProfitability) {
  const isNegative = value[0] === "-" || percentage[0] === "-";

  const isEmpty =
    (value === "" && percentage === "") || (!value && !percentage);

  const sensitiveInfo = "--,--";

  const inspectClassName = classNames(
    "Profitability-Phoenix",
    { loading, isNegative: isNegative, onBlur },
    className
  );

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Skeleton width={120} height={24} borderRadius={4} />
          <Box className="ds-profitability-skeleton-spacing">
            <Skeleton width={120} height={4} borderRadius={8} />
          </Box>
          <Skeleton width={50} height={12} borderRadius={2} />
        </Box>
      );
    }
    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        dataTestId={dataTestId}
      >
        {onBlur ? (
          <SensitiveInfo className="ds-profitability-blur" />
        ) : (
          <Box className="ds-profitability-value-wrapper">
            {(sensitiveInfoVisible || isEmpty) && <Text>{sensitiveInfo}</Text>}
            {Boolean(value) && !sensitiveInfoVisible && <Text>{value}</Text>}
            {Boolean(percentage) && !sensitiveInfoVisible && (
              <Text>({percentage})</Text>
            )}
          </Box>
        )}
        <Box className="ds-profitability-bar" />
        {Boolean(period) && <Text>{period}</Text>}
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    inspectClassName,
    isEmpty,
    loading,
    onBlur,
    percentage,
    period,
    sensitiveInfoVisible,
    value,
  ]);

  return renderContent();
}
