import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IExtractItem } from "./types";
export * from "./types";

/**
 * ExtractItem
 * @example
 * <ExtractItem
    title="Grana recebida | TED"
    description="Natasha Romanova"
    activityLabel="Banco original"
    date="11 Mar"
    value="R$ 12.000,00"
    loading
    iconLeft={<CurrencyDollar.Web width={26} height={26} fill="#00CC00" />}
  />
 * @param title atributo do tipo string para o titulo
 * @param description atributo do tipo string para o descrição
 * @param activityLabel atributo do tipo string para o label abaixo da descrição
 * @param value atributo do tipo string para o valor
 * @param date atributo do tipo string para o data
 * @param iconLeft atributo do tipo ReactNode para o icone a esquerda
 * @returns retorna um JSX.Element
*/

export function ExtractItem({
  loading = false,
  className,
  dataComponent = "ExtractItem",
  title,
  description,
  activityLabel,
  value,
  date,
  iconLeft,
  dataTestId,
}: IExtractItem) {
  const inspectClassName = classNames(
    "ExtractItem-Phoenix",
    { loading },
    className
  );

  const renderContent = React.useCallback(() => {
    if (loading) {
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          dataTestId={dataTestId}
        >
          <Skeleton className="ds-loading-icon" />
          <Skeleton className="ds-loading-default" />

          <Skeleton className="ds-loading-description" />

          <Skeleton className="ds-loading-date" />
          <Skeleton className="ds-loading-default" />
        </Box>
      );
    }
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        dataTestId={dataTestId}
      >
        {Boolean(iconLeft) && iconLeft}
        <Text className="ds-extract-item-title">{Boolean(title) && title}</Text>
        <Box className="ds-extract-item-content">
          <Text className="ds-extract-item-description">
            {Boolean(description) && description}
          </Text>
          <Text className="ds-extract-item-description">
            {Boolean(activityLabel) && activityLabel}
          </Text>
        </Box>
        <Text className="ds-extract-item-date">{Boolean(date) && date}</Text>
        <Text className="ds-extract-item-value">{Boolean(value) && value}</Text>
      </Box>
    );
  }, [
    activityLabel,
    dataComponent,
    dataTestId,
    date,
    description,
    iconLeft,
    inspectClassName,
    loading,
    title,
    value,
  ]);

  return renderContent();
}
