import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ICardBalanceTrade } from "./types";
export * from "./types";

/**
 * CardBalanceTrade
 * @example
 *   <CardBalanceTrade
        label={"Saldo em real"}
        value={"R$ 22.332,79"}
        error={""}
        loading={false}
    />
 * @param label atributo do tipo string.
 * @param value atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function CardBalanceTrade({
  error = "",
  loading = false,
  label,
  value,
  className,
  dataComponent = "CardBalanceTrade",
  dataTestId,
}: ICardBalanceTrade) {
  const inspectClassName = classNames(
    "CardBalanceTrade-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton-loading" />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-container">
            <Text className="ds-label">{label}</Text>
            <Text className="ds-value">{value}</Text>
          </Box>
        </Box>
      );
    },
    [dataComponent, dataTestId, inspectClassName, label, value]
  );

  return renderContent(error, loading);
}
