import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IExchangeCard } from "./types";
export * from "./types";

/**
 * ExchangeCard
 * @example
 *   <ExchangeCard
       loading={false}
       error=""
       title="Converter real para dólar"
       titleIcon= <FlagSquareBr.Web height={24} width={24} fill="#136C4C" />
       rightIcon= <ChevronRight.Web height={16} width={16} fill="#136C4C" />
       description="Converta seu saldo de real pro dólar pra investir na Bolsa Gringa."
    />
 * @param description atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param onClick atributo do tipo MouseEventHandler.
 * @param rightIcon atributo do tipo JSX.Element.
 * @param title atributo do tipo string.
 * @param titleIcon atributo do tipo JSX.Element.
 * @returns retorna um JSX.Element.
 */

export function ExchangeCard({
  className,
  dataComponent = "ExchangeCard",
  dataTestId,
  error = "",
  loading = false,
  onClick,
  description,
  rightIcon,
  title,
  titleIcon,
}: IExchangeCard) {
  const inspectClassName = classNames(
    "ExchangeCard-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box className={inspectClassName} data-testid={dataTestId}>
          <Skeleton className="ds-exchange-skeleton" />
        </Box>
      );
    }
    if (error) {
      return <Text data-testid={dataTestId}>{error}</Text>;
    }
    return (
      <Box
        dataComponent={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
        onClick={onClick}
      >
        <Box>
          <Box className="ds-exchange-title-wrapper">
            {Boolean(titleIcon) && titleIcon}
            <Text className="ds-exchange-title">{Boolean(title) && title}</Text>
          </Box>
          <Text>{Boolean(description) && description}</Text>
        </Box>
        {Boolean(rightIcon) && rightIcon}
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
    rightIcon,
    title,
    titleIcon,
  ]);

  return renderContent();
}
