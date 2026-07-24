import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { CheckboxCircle } from "../CheckboxCircle/CheckboxCircle";
import "./styles.less";
import { ISelectTrade } from "./types";
export * from "./types";

/**
 * SelectTrade
 * @example
 *   <SelectTrade
      valueCheck={false}
      onClick={() => {}}
      onChangeCheck={() => !valueCheck}
      title='Limitada'
      description='Para comprar esse ativo por um preço acima do atual'
      loading={false}
    />
 * @param description atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param onChangeCheck atributo do tipo function.
 * @param onClick atributo do tipo function.
 * @param title atributo do tipo string.
 * @param valueCheck atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export function SelectTrade({
  className,
  dataComponent = "SelectTrade",
  description,
  loading = false,
  onChangeCheck,
  onClick,
  title,
  valueCheck = false,
  dataTestId,
}: ISelectTrade) {
  const inspectClassName = classNames(
    "SelectTrade-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Skeleton className="ds-skeleton" />
        </Box>
      );
    }

    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
        onClick={(e) => {
          onChangeCheck(!valueCheck);
          if (onClick) {
            onClick(e);
          }
        }}
      >
        <CheckboxCircle checked={valueCheck} disabled className="ds-checkbox" />
        <Box className="ds-container">
          {Boolean(title) && <Text className="ds-title">{title}</Text>}
          {Boolean(description) && (
            <Text className="ds-description">{description}</Text>
          )}
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    description,
    inspectClassName,
    loading,
    onChangeCheck,
    onClick,
    title,
    valueCheck,
  ]);

  return renderContent();
}
