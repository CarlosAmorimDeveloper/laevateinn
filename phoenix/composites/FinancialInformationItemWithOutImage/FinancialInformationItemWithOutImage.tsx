import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IFinancialInformationItemWithOutImage } from "./types";
export * from "./types";

/**
 * FinancialInformationItemWithOutImage
 * @example
 *   <FinancialInformationItemWithOutImage
      error= ""
      loading= {false}
      title= "Faturamento"
      value= "R$ 80,4 Mi"
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param title atributo do tipo string.
 * @param value atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function FinancialInformationItemWithOutImage({
  className,
  dataComponent = "FinancialInformationItemWithOutImage",
  error = "",
  loading = false,
  title,
  value,
  ...props
}: IFinancialInformationItemWithOutImage) {
  const inspectClassName = classNames(
    "FinancialInformationItemWithOutImage-Phoenix",
    { loading },
    className
  );
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassName}>
            <Skeleton className="ds-skeleton-container" />
          </Box>
        );
      }
      if (error) {
        return <Text>{error}</Text>;
      }
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          {...props}
        >
          <Box className="ds-container">
            <Text className="ds-title">{title}</Text>
            <Text className="ds-value">{value}</Text>
          </Box>
        </Box>
      );
    },
    [dataComponent, inspectClassName, props, title, value]
  );

  return renderContent(error, loading);
}
