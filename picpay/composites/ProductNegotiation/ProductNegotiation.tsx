import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { ButtonPrimary } from "../ButtonPrimary";
import { ButtonSecondary } from "../ButtonSecondary/ButtonSecondary";
import "./styles.less";
import { IProductNegotiation } from "./types";
export * from "./types";

/**
 * ProductNegotiation
 * @example
 *   <ProductNegotiation
    loading={false}
    leftButtonLabel="Vender"
    rightButtonLabel="Comprar"
    leftButtonClick={() => {}}
    rightButtonClick={() => {}}
    />
 * @param leftButtonClick atributo do tipo function.
 * @param leftButtonLabel atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param rightButtonClick atributo do tipo function.
 * @param rightButtonLabel atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ProductNegotiation({
  className,
  leftButtonLabel,
  leftButtonClick,
  loading = false,
  rightButtonLabel,
  rightButtonClick,
  dataComponent = "ProductNegotiation",
  dataTestId,
}: IProductNegotiation) {
  const inspectClassName = classNames(
    "ProductNegotiation-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton-on-left" />
            <Skeleton className="ds-skeleton-on-right" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <ButtonSecondary onClick={leftButtonClick}>
            {leftButtonLabel}
          </ButtonSecondary>
          <ButtonPrimary onClick={rightButtonClick}>
            {rightButtonLabel}
          </ButtonPrimary>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      leftButtonClick,
      leftButtonLabel,
      rightButtonClick,
      rightButtonLabel,
    ]
  );

  return renderContent(loading);
}
