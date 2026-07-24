import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { TextPercentVariation } from "../TextPercentVariation/TextPercentVariation";
import "./styles.less";
import { IActiveDetails } from "./types";
export * from "./types";

/**
 * ActiveDetails
 * @example
 *   <ActiveDetails
        iconWallet={<Wallet.Web height={16} width={16} />}
        ticker="jbss3"
        description="está na sua carteira"
        ammount="2.000"
        ammountLabel="Qtde"
        priceAverage="R$ 35,98"
        priceAverageDescription="Preço médio"
        totalValue="R$ 71.600,13"
        totalValueDescription="Total investido"
        profitability="4,12"
        profitabilityLabel="Rentabilidade"
        error={false}
        loading={false}
      />
 * @param iconWallet atributo do tipo JSX.Element.
 * @param ticker atributo do tipo string
 * @param description atributo do tipo string
 * @param ammount atributo do tipo string para a quantidade
 * @param ammountLabel atributo do tipo string para a label da quantidade
 * @param priceAverage atributo do tipo string para o preço médio
 * @param priceAverageDescription atributo do tipo string para a label do preço médio
 * @param totalValue atributo do tipo string para o total investido
 * @param totalValueDescription atributo do tipo string para a label do total investido
 * @param profitability atributo do tipo string para a rentabilidade
 * @param profitabilityLabel atributo do tipo string para a label da rentabilidade
 * @param error atributo do tipo boolean
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function ActiveDetails({
  className,
  dataComponent = "ActiveDetails",
  ammount,
  ammountLabel,
  description,
  error = false,
  iconWallet,
  loading = false,
  priceAverage,
  priceAverageDescription,
  profitability,
  profitabilityLabel,
  ticker,
  totalValue,
  totalValueDescription,
  dataTestId,
}: IActiveDetails) {
  const inspectClassName = classNames(
    "ActiveDetails-Picpay",
    { loading },
    className
  );

  const renderHeader = useCallback(
    (
      loading?: boolean,
      iconWallet?: JSX.Element | null,
      ticker?: string | null,
      description?: string | null
    ) => {
      if (loading) {
        return (
          <Skeleton className="ds-header-loading" data-testid={dataTestId} />
        );
      }
      return (
        <Box data-component={dataComponent} className="ds-header">
          {Boolean(iconWallet) && iconWallet}
          <Text className="ds-ticker">{`${ticker?.toUpperCase()} ${description}`}</Text>
        </Box>
      );
    },
    [dataComponent, dataTestId]
  );

  const renderContainerCardTop = useCallback(
    (
      ammount?: string | null,
      ammountLabel?: string | null,
      error?: boolean,
      loading?: boolean,
      totalValue?: string | null,
      totalValueDescription?: string | null
    ) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className="ds-container-cards"
            data-testid={dataTestId}
          >
            <Skeleton className="ds-card-loading" />
            <Skeleton className="ds-card-loading" />
          </Box>
        );
      }
      return (
        <Box data-component={dataComponent} className="ds-container-cards">
          <Box className={error ? "ds-error" : "ds-card"}>
            <Text className="ds-value">{ammount}</Text>
            <Text className="ds-label">{ammountLabel}</Text>
          </Box>
          <Box className="ds-card">
            <Text className="ds-value">{totalValue}</Text>
            <Text className="ds-label">{totalValueDescription}</Text>
          </Box>
        </Box>
      );
    },
    [dataComponent, dataTestId]
  );

  const renderContainerCardBottom = useCallback(
    (
      loading?: boolean,
      priceAverage?: string | null,
      priceAverageDescription?: string | null,
      profitability?: string,
      profitabilityLabel?: string | null
    ) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className="ds-container-cards"
            data-testid={dataTestId}
          >
            <Skeleton className="ds-card-loading" />
            <Skeleton className="ds-card-loading" />
          </Box>
        );
      }
      return (
        <Box data-component={dataComponent} className={"ds-container-cards"}>
          <Box className="ds-card">
            <Text className="ds-value">{priceAverage}</Text>
            <Text className="ds-label">{priceAverageDescription}</Text>
          </Box>
          <Box className="ds-card">
            <TextPercentVariation
              className="ds-value-profitability"
              hasRightIcon
              percentageDayVariation={profitability}
              loading={loading}
              iconType="arrow"
            />
            <Text className="ds-label">{profitabilityLabel}</Text>
          </Box>
        </Box>
      );
    },
    [dataComponent, dataTestId]
  );

  return (
    <Box
      data-component={dataComponent}
      className={inspectClassName}
      data-testid={dataTestId}
    >
      {renderHeader(loading, iconWallet, ticker, description)}
      {renderContainerCardTop(
        ammount,
        ammountLabel,
        error,
        loading,
        totalValue,
        totalValueDescription
      )}
      {renderContainerCardBottom(
        loading,
        priceAverage,
        priceAverageDescription,
        profitability,
        profitabilityLabel
      )}
    </Box>
  );
}
