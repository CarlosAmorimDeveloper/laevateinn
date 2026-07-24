import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { BoxAnimated } from "../../../src/components/primitives/BoxAnimated";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { ITradingBook } from "./types";
export * from "./types";

/**
 * TradingBook
 * @example
 *   <TradingBook
    loading={false}
    bookForce={{
      buyPercentage: 0.25,
      sellPercentage: 1,
    }}
    leftLabel="Venda"
    rightLabel="Compra"
    />
 * @param loading atributo do tipo boolean
 * @param bookForce do tipo de um objeto que contenha buyPercentage e sellPercentage.
 * @param leftLabel atributo do tipo string ou number.
 * @param rightLabel atributo do tipo string ou number.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function TradingBook({
  bookForce,
  className,
  dataComponent = "TradingBook",
  leftLabel,
  loading,
  rightLabel,
  dataTestId,
}: ITradingBook) {
  const inspectClassName = classNames(
    "TradingBook-Picpay",
    { loading },
    className
  );

  const { buyPercentage, sellPercentage } = { ...bookForce };

  const checkSellPercentageValue =
    typeof sellPercentage === "number"
      ? (sellPercentage * 100).toFixed(1)
      : (Number(sellPercentage) * 100).toFixed(1);

  const checkBuyPercentageValue =
    typeof buyPercentage === "number"
      ? (buyPercentage * 100).toFixed(1)
      : (Number(buyPercentage) * 100).toFixed(1);

  const formattedSellPercentage =
    Number(checkSellPercentageValue) > 100 ? 100 : checkSellPercentageValue;
  const formattedBuyPercentage =
    Number(checkBuyPercentageValue) > 100 ? 100 : checkBuyPercentageValue;

  const renderContent = useCallback(
    (loading?: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-percentage-wrapper">
            {Boolean(sellPercentage) ? (
              <Text className="ds-percentage">
                {String(formattedSellPercentage).replace(".", ",")}%
              </Text>
            ) : (
              <Box className="ds-sensitive-info">
                <SensitiveInfo maxWidth={50} height={2} />
              </Box>
            )}
            {Boolean(buyPercentage) ? (
              <Text className="ds-percentage">
                {String(formattedBuyPercentage).replace(".", ",")}%
              </Text>
            ) : (
              <Box className="ds-sensitive-info">
                <SensitiveInfo maxWidth={50} height={2} />
              </Box>
            )}
          </Box>
          <Box className="ds-container">
            <BoxAnimated
              key="red-progress-bar green-progress-bar"
              className="ds-red-progress"
              animate={{ width: `${formattedSellPercentage}%` }}
              style={{
                borderRadius:
                  Number(formattedSellPercentage) === 100 ||
                  Number(formattedSellPercentage) === 0
                    ? 8
                    : undefined,
              }}
              transition={{ ease: "easeInOut" }}
            />
            <BoxAnimated
              key="green-progress-bar"
              className="ds-green-progress"
              animate={{ width: `${formattedBuyPercentage}%` }}
              style={{
                borderRadius:
                  Number(formattedBuyPercentage) === 100 ||
                  Number(formattedSellPercentage) === 0
                    ? 8
                    : undefined,
              }}
              transition={{ ease: "easeInOut" }}
            />
          </Box>
          <Box className="ds-label-wrapper">
            <Text className="ds-label">{Boolean(leftLabel) && leftLabel}</Text>
            <Text className="ds-label">
              {Boolean(rightLabel) && rightLabel}
            </Text>
          </Box>
        </Box>
      );
    },
    [
      buyPercentage,
      dataComponent,
      dataTestId,
      formattedBuyPercentage,
      formattedSellPercentage,
      inspectClassName,
      leftLabel,
      rightLabel,
      sellPercentage,
    ]
  );

  return renderContent(loading);
}
