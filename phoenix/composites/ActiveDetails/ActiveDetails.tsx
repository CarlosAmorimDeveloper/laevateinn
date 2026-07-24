import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { TextPercentVariation } from "../TextPercentVariation";
import "./styles.less";
import { IActiveDetails } from "./types";
export * from "./types";
/**
 * ActiveDetails
 * @example
 *   <ActiveDetails
        ammount="2.000"
        ammountLabel="Qtde"
        description="está na sua carteira"
        error={false}
        icon={<Wallet.Web height={16} width={16}/>}
        loading={false}
        priceAverage="R$ 35,98"
        priceAverageDescription="Preço médio"
        profitability="4,12"
        profitabilityLabel="Rentabilidade"
        ticker="jbss3"
        totalValue="R$ 71.600,13"
        totalValueDescription="Total investido"
      />
 * @param ammount atributo do tipo string para a quantidade.
 * @param ammountLabel atributo do tipo string para a label da quantidade.
 * @param description atributo do tipo string.
 * @param error atributo do tipo boolean.
 * @param icon atributo do tipo JSX.Element.
 * @param loading atributo do tipo boolean.
 * @param priceAverage atributo do tipo string para o preço médio.
 * @param priceAverageDescription atributo do tipo string para a label do preço médio.
 * @param profitability atributo do tipo string para a rentabilidade.
 * @param profitabilityLabel atributo do tipo string para a label da rentabilidade.
 * @param ticker atributo do tipo string.
 * @param totalValue atributo do tipo string para o total investido.
 * @param totalValueDescription atributo do tipo string para a label do total investido.
 * @returns retorna um JSX.Element.
 */

export function ActiveDetails({
  className,
  dataComponent = "ActiveDetails",
  ammount,
  ammountLabel,
  description,
  error = false,
  icon,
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
    "ActiveDetails-Phoenix",
    { loading },
    className
  );

  const renderHeader = useCallback(
    (
      loading?: boolean,
      icon?: JSX.Element,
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
          {Boolean(icon) && icon}
          {Boolean(ticker) && (
            <Text className="ds-ticker">
              {`${ticker?.toUpperCase()} ${description}`}
            </Text>
          )}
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
        <Box
          data-component={dataComponent}
          className="ds-container-cards"
          data-testid={dataTestId}
        >
          {Boolean(ammountLabel) && Boolean(ammount) && (
            <Box className={error ? "ds-error" : "ds-card"}>
              {Boolean(ammount) && <Text className="ds-value">{ammount}</Text>}
              {Boolean(ammountLabel) && (
                <Text className="ds-label">{ammountLabel}</Text>
              )}
            </Box>
          )}
          {Boolean(totalValueDescription) && Boolean(totalValue) && (
            <Box className="ds-card">
              {Boolean(totalValue) && (
                <Text className="ds-value">{totalValue}</Text>
              )}
              {Boolean(totalValueDescription) && (
                <Text className="ds-label">{totalValueDescription}</Text>
              )}
            </Box>
          )}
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
        <Box
          data-component={dataComponent}
          className={"ds-container-cards"}
          data-testid={dataTestId}
        >
          {Boolean(priceAverageDescription) && Boolean(priceAverage) && (
            <Box className="ds-card">
              {Boolean(priceAverage) && (
                <Text className="ds-value">{priceAverage}</Text>
              )}
              {Boolean(priceAverageDescription) && (
                <Text className="ds-label">{priceAverageDescription}</Text>
              )}
            </Box>
          )}
          {Boolean(profitabilityLabel) && Boolean(profitability) && (
            <Box className="ds-card">
              <TextPercentVariation
                className="ds-value-profitability"
                hasRightIcon
                percentageDayVariation={profitability}
                loading={loading}
                iconType="arrow"
              />
              {Boolean(profitabilityLabel) && (
                <Text className="ds-label">{profitabilityLabel}</Text>
              )}
            </Box>
          )}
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
      {renderHeader(loading, icon, ticker, description)}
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
