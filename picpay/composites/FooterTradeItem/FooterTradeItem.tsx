import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ButtonPrimary } from "../ButtonPrimary";
import { ButtonSecondary } from "../ButtonSecondary/ButtonSecondary";
import "./styles.less";
import { IFooterTradeItem } from "./types";
export * from "./types";

/**
 * FooterTradeItem
 * @example
 * <FooterTradeItem
    side={"buy"}
    inative={false}
    loading={false}
    buttonText={"Comprar"}
    error={""}
    inputSubtotal={"R$ 0,00"}
    labelSubtotal={"Total aproximado"}
      />

 * @param buttonCallback função de tratamento do evento do botão
 * @param buttonText texto do botão de avançar
 * @param inputSubtotal valor de subtotal
 * @param labelSubtotal etiqueta de subtotal
 * @param loading atributo do tipo boolean
 * @param side atributo do tipo select
 * @param dataTestId atributo do tipo string.
 */

export const FooterTradeItem = ({
  buttonText = "",
  className,
  dataComponent = "FooterTradeItem",
  error = "",
  inative = false,
  inputSubtotal = "",
  labelSubtotal = "",
  loading = false,
  side = "buy",
  onClick,
  href = "",
  dataTestId,
}: IFooterTradeItem) => {
  const inspectClassName = classNames(
    "FooterTradeItem-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Box className="ds-container-loading">
              <Box className="ds-title-subtotal-loading ">
                <Skeleton className="ds-input-subtotal-loading" />
                <Skeleton className="ds-label-subtotal-loading" />
              </Box>
              <Box className="ds-button-container-loading">
                <Skeleton className="ds-button-loading" />
              </Box>
            </Box>
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }

      const renderSide = () => {
        return (
          <Box className="ds-button-container" data-testid={dataTestId}>
            {side === "buy" ? (
              <ButtonPrimary href={href} onClick={onClick} disabled={inative}>
                {buttonText}
              </ButtonPrimary>
            ) : (
              <ButtonSecondary href={href} onClick={onClick} disabled={inative}>
                {buttonText}
              </ButtonSecondary>
            )}
          </Box>
        );
      };

      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Box className="ds-container">
            <Box className="ds-footer-wrapper">
              <Text className="ds-input-subtotal">{inputSubtotal}</Text>
              <Text className="ds-label-subtotal">{labelSubtotal}</Text>
            </Box>
            {renderSide()}
          </Box>
        </Box>
      );
    },
    [
      inspectClassName,
      dataComponent,
      dataTestId,
      inputSubtotal,
      labelSubtotal,
      side,
      href,
      onClick,
      inative,
      buttonText,
    ]
  );

  return renderContent(error, loading);
};
