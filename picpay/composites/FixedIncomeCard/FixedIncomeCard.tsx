import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text/Text";

import "./styles.less";
import { IFixedIncomeCard } from "./types";
export * from "./types";

/**
 * FixedIncomeCard
 * @example
 *   <FixedIncomeCard
      loading={false}
      error={''}
      tag={"Prefixado jun/2032"}
      title={"LCA Banco Original"}
      description={"103,50% do CDI"}
      valueLabel={"Valor mínimo"}
      subTitle={'Juros semestrais'}
      value={"R$ 4.830,50"}
      onClick={() => {}}
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean.
 * @param tag atributo do tipo string.
 * @param title atributo do tipo string.
 * @param subTitle atributo do tipo string.
 * @param description atributo do tipo string.
 * @param valueLabel atributo do tipo string.
 * @param value atributo do tipo string.
 * @param onClick atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function FixedIncomeCard({
  error = "",
  loading = false,
  dataTestId,
  className,
  tag,
  title,
  description,
  valueLabel,
  value,
  dataComponent = "FixedIncomeCard",
  onClick,
  subTitle,
}: IFixedIncomeCard) {
  const inspectClassName = classNames(
    "FixedIncomeCard",
    { loading },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          data-component={dataComponent}
          data-testid={dataTestId}
          className={inspectClassName}
        >
          <Skeleton className="fixed-income-card-skeleton" />
        </Box>
      );
    }
    if (error) {
      return (
        <Text data-component={dataComponent} data-testid={dataTestId}>
          {error}
        </Text>
      );
    }
    return (
      <Box
        data-component={dataComponent}
        data-testid={dataTestId}
        className={inspectClassName}
        onClick={onClick}
      >
        <Box>
          {Boolean(tag) && (
            <Box className="fixed-tag-container">
              <Text className="fixed-tag-name">{tag}</Text>
            </Box>
          )}
          <Box className="fixed-card-content">
            {Boolean(title) && (
              <Text className="fixed-card-value">{title}</Text>
            )}
            {Boolean(subTitle) && (
              <Text className="fixed-card-subtitle">{subTitle}</Text>
            )}

            {Boolean(description) && (
              <Text className="fixed-card-description">{description}</Text>
            )}
          </Box>
        </Box>
        <Box className="fixed-card-value-wrapper">
          {Boolean(valueLabel) && (
            <Text className="fixed-card-value-label">{valueLabel}</Text>
          )}
          {Boolean(value) && <Text className="fixed-card-value">{value}</Text>}
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    description,
    error,
    inspectClassName,
    loading,
    onClick,
    subTitle,
    tag,
    title,
    value,
    valueLabel,
  ]);

  return renderContent();
}
