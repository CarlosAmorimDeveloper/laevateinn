import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { TextPercentVariation } from "../TextPercentVariation";
import "./styles.less";
import { IActiveDetailsFuture } from "./types";
export * from "./types";
/**
 * ActiveDetailsFuture
 * @example
 *   <ActiveDetailsFuture
        ammount="2.000"
        ammountLabel="Qtde"
        description="está na sua carteira"
        icon={<Wallet.Web height={16} width={16}/>}
        loading={false}
        profitability="4,12"
        profitabilityLabel="Rentabilidade"
        ticker="jbss3"
      />
 * @param ammount atributo do tipo string para a quantidade.
 * @param ammountLabel atributo do tipo string para a label da quantidade.
 * @param description atributo do tipo string.
 * @param icon atributo do tipo JSX.Element.
 * @param loading atributo do tipo boolean.
 * @param profitability atributo do tipo string para a rentabilidade.
 * @param profitabilityLabel atributo do tipo string para a label da rentabilidade.
 * @param ticker atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ActiveDetailsFuture({
  className,
  dataComponent = "ActiveDetailsFuture",
  ammount,
  ammountLabel,
  description,
  icon,
  loading = false,
  profitability,
  profitabilityLabel,
  ticker,
  dataTestId,
}: IActiveDetailsFuture) {
  const inspectClassName = classNames(
    "ActiveDetailsFuture-Phoenix",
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
        <Box
          data-component={dataComponent}
          className="ds-header"
          data-testid={dataTestId}
        >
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

  const renderContainerCardBottom = useCallback(
    (
      loading?: boolean,
      ammount?: string | null,
      ammountLabel?: string | null,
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
          </Box>
        );
      }
      return (
        <Box
          data-component={dataComponent}
          className={"ds-container-cards"}
          data-testid={dataTestId}
        >
          {Boolean(ammountLabel) && Boolean(ammount) && (
            <Box className="ds-card">
              {Boolean(ammount) && <Text className="ds-value">{ammount}</Text>}
              {Boolean(ammountLabel) && (
                <Text className="ds-label">{ammountLabel}</Text>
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
      {renderContainerCardBottom(
        loading,
        ammount,
        ammountLabel,
        profitability,
        profitabilityLabel
      )}
    </Box>
  );
}
