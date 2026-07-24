import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { TextPercentVariation } from "../TextPercentVariation/TextPercentVariation";
import "./styles.less";
import { IExtractItem } from "./types";
export * from "./types";

/**
 * ExtractItem
 * @example
     <ExtractItem
        date= "18h34"
        icon={<Cashback.Web height={25} width={25} fill="#000" />}
        label= "Total"
        region= "br"
        title= "Câmbio real pra dólar"
        value= "+354,98"
        loading={false}
        error={''}
    />
 * @param date atributo do tipo string. Sem valor default. ( exemplo = "18h34" )
 * @param icon atributo do tipo JSX.Element.
 * @param label atributo do tipo string. Sem valor default. ( exemplo = "Total" )
 * @param percentual atributo do tipo string.
 * @param region atributo do tipo select. Valores: 'br' | 'us'.
 * @param title atributo do tipo string. Sem valor default. ( exemplo = "Câmbio real pra dólar" )
 * @param value atributo do tipo string. Sem valor default. ( exemplo = "+354,98" )
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function ExtractItem({
  className,
  dataComponent = "ExtractItem",
  date,
  error = "",
  icon,
  label,
  loading = false,
  title,
  value,
  region,
  dataTestId,
}: IExtractItem) {
  const inspectClassName = classNames(
    "ExtractItem-Picpay",
    { loading },
    className
  );
  const renderContent = React.useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Skeleton className="ds-skeleton-icon" />
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton-title" />
              <Skeleton className="ds-skeleton-date" />
            </Box>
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
          {Boolean(icon) && <Box className="ds-icon">{icon}</Box>}
          <Box className="ds-container">
            <Box className="ds-header">
              <Text className="ds-title">{title}</Text>
              <Text className="ds-date">{date}</Text>
            </Box>
            <Box className="ds-footer">
              <Text className="ds-label">{label}</Text>
              <TextPercentVariation
                percentageDayVariation={value}
                className="ds-value"
                region={region}
              />
            </Box>
          </Box>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      date,
      icon,
      inspectClassName,
      label,
      region,
      title,
      value,
    ]
  );

  return renderContent(error, loading);
}
