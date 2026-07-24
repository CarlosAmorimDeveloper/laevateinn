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
      error={'error'}
      label= "fev 2022",
      loading
      title= "Faturamento",
      value= "R$ 80,4 Mi",
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param label atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @param title atributo do tipo string.
 * @param value atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function FinancialInformationItemWithOutImage({
  className,
  dataComponent = "FinancialInformationItemWithOutImage",
  error = "",
  label,
  loading = false,
  title,
  value,
  dataTestId,
  ...props
}: IFinancialInformationItemWithOutImage) {
  const inspectClassName = classNames(
    "FinancialInformationItemWithOutImage-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Skeleton className="ds-skeleton-container" />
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
          {...props}
        >
          <Box className="ds-container">
            <Text className="ds-title">{title}</Text>
            <Text className="ds-value">{value}</Text>
            <Text className="ds-label">{label}</Text>
          </Box>
        </Box>
      );
    },
    [dataComponent, inspectClassName, dataTestId, props, title, value, label]
  );

  return renderContent(error, loading);
}
