import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IButtonBottom } from "./types";
export * from "./types";

/**
 * ButtonBottom
 * @example
 *   <ButtonBottom
      error={'error'}
      loading
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function ButtonBottom({
  className,
  dataComponent = "ButtonBottom",
  error = "",
  icon,
  label,
  loading = false,
  dataTestId,
}: IButtonBottom) {
  const inspectClassName = classNames(
    "ButtonBottom-Picpay",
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
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          {Boolean(icon) && icon}
          <Text className="ds-label">{label}</Text>
        </Box>
      );
    },
    [dataComponent, dataTestId, icon, inspectClassName, label]
  );

  return renderContent(error, loading);
}
