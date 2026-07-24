import classNames from "classnames";
import { ReactNode, useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IGeralWallet } from "./types";
export * from "./types";

/**
 * GeralWallet
 * @example
 * <GeralWallet
    labelAccountBalance="Saldo em conta"
    labelInvestment="Investido"
    labelWallet="Carteira Brazuca"
    percentage="70%"
    valueAccountBalance="R$ 5.084,00"
    valueInvestment="R$ 10.000,74"
    valueWallet="R$ 15.084,74"
    colorBar="#5cff6c"
    exchangeDollarValue="US$ 1.00"
    exchangeIcon={<ArrowSwapCircle.Web width={12} height={12} fill="#5C6E75" />}
    exchangeRealValue="R$ 5.0991"
  /> 
 * @param labelAccountBalance atributo do tipo string.
 * @param labelInvestment atributo do tipo string.
 * @param labelWallet atributo do tipo string.
 * @param percentage atributo do tipo string.
 * @param valueAccountBalance atributo do tipo string.
 * @param valueInvestment atributo do tipo string.
 * @param valueWallet atributo do tipo string.
 * @param colorBar atributo do tipo string para a cor das barras.
 * @param exchangeDollarValue atributo do tipo string para o valor do cambio dolar.
 * @param exchangeIcon atributo do tipo ReactNode para o icone de cambio.
 * @param exchangeRealValue atributo do tipo string para o valor do cambio real.
 * @param loading atributo do tipo boolean.
 * @returns retorna um JSX.Element. 
*/

export function GeralWallet({
  loading = false,
  className,
  dataComponent = "GeralWallet",
  labelAccountBalance,
  labelInvestment,
  labelWallet,
  percentage,
  valueAccountBalance,
  valueInvestment,
  valueWallet,
  exchangeDollarValue,
  exchangeRealValue,
  exchangeIcon,
  colorBar,
}: IGeralWallet) {
  const inspectClassName = classNames(
    "GeralWallet-Phoenix",
    { loading },
    className
  );

  const renderExchangeContent = useCallback(
    (
      exchangeDollarValue: string | null | undefined,
      exchangeIcon: ReactNode,
      exchangeRealValue: string | null | undefined
    ) => {
      if (exchangeDollarValue && exchangeRealValue && exchangeIcon) {
        return (
          <Box className="ds-exchange-content">
            <Text className="ds-exchange-value">
              {Boolean(exchangeDollarValue) && exchangeDollarValue}
            </Text>
            {exchangeIcon}
            <Text className="ds-exchange-value">
              {Boolean(exchangeRealValue) && exchangeRealValue}
            </Text>
          </Box>
        );
      } else {
        return;
      }
    },
    []
  );

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box data-component={dataComponent} className={inspectClassName}>
          <Box className="ds-wallet-container">
            <Box
              className="ds-wallet-bar"
              style={{ backgroundColor: colorBar }}
            />
            <Box className="ds-wallet-content">
              <Skeleton className="ds-wallet-loading" />
            </Box>
            <Box className="ds-wallet-percentage-content">
              <Skeleton className="ds-wallet-percentage-loading" />
            </Box>
          </Box>
          <Box className="ds-invest-container">
            <Box className="ds-invest-content">
              <Skeleton className="ds-invest-loading" />
            </Box>

            <Box className="ds-invest-content">
              <Skeleton className="ds-account-balance-loading" />
            </Box>
          </Box>
        </Box>
      );
    }
    return (
      <Box data-component={dataComponent} className={inspectClassName}>
        <Box className="ds-wallet-container">
          <Box
            className="ds-wallet-bar"
            style={{ backgroundColor: colorBar }}
          />
          <Box className="ds-wallet-content">
            <Text className="ds-wallet-label">
              {Boolean(labelWallet) && labelWallet}
            </Text>
            <Text className="ds-wallet-value">
              {Boolean(valueWallet) && valueWallet}
            </Text>
          </Box>

          <Box className="ds-wallet-percentage-content">
            <Text className="ds-wallet-percentage-value">
              {Boolean(percentage) && percentage}
            </Text>
            <Box
              className="ds-wallet-percentage-bar"
              style={{ backgroundColor: colorBar }}
            />
          </Box>
        </Box>

        <Box className="ds-invest-container">
          <Box className="ds-invest-content">
            <Text className="ds-invest-label">
              {Boolean(labelInvestment) && labelInvestment}
            </Text>
            <Text className="ds-invest-value">
              {Boolean(valueInvestment) && valueInvestment}
            </Text>
            {renderExchangeContent(
              exchangeDollarValue,
              exchangeIcon,
              exchangeRealValue
            )}
          </Box>

          <Box className="ds-invest-content">
            <Text className="ds-invest-label">
              {Boolean(labelAccountBalance) && labelAccountBalance}
            </Text>
            <Text className="ds-account-balance-value">
              {Boolean(valueAccountBalance) && valueAccountBalance}
            </Text>
          </Box>
        </Box>
      </Box>
    );
  }, [
    colorBar,
    dataComponent,
    exchangeDollarValue,
    exchangeIcon,
    exchangeRealValue,
    inspectClassName,
    labelAccountBalance,
    labelInvestment,
    labelWallet,
    loading,
    percentage,
    renderExchangeContent,
    valueAccountBalance,
    valueInvestment,
    valueWallet,
  ]);

  return renderContent();
}
