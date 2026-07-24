import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import { TagStatus } from "../TagStatus";
import "./styles.less";
import { IMyOrderListItem } from "./types";
export * from "./types";

/**
 * MyOrderListItem
 * @example
 *   <MyOrderListItem
    loading={false}
    type={"execute"}
    tickerImage={"https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"}
    company={"Petrobras"}
    ticker={"PETR4"}
    labelTag={"Executado"}
    error={""}
    iconArrow={<ArrowRight.Web height={24} width={24} fill="#333333" />}
    orderTypeLabel={"Tipo de pedido"}
    orderTypeValue={"Compra"}
    quantityLabel={"Quantidade"}
    quantityValue={"200"}
    updateLabel={"Atualização"}
    updateValue={"14/04/2022"}
    href={""}
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function MyOrderListItem({
  error = "",
  loading = false,
  className,
  dataComponent = "MyOrderListItem",
  tickerImage,
  company,
  ticker,
  iconArrow,
  labelTag,
  orderTypeLabel,
  orderTypeValue,
  quantityLabel,
  quantityValue,
  updateLabel,
  updateValue,
  onClickArrow,
  type = "execute",
  href = "",
  dataTestId,
}: IMyOrderListItem) {
  const inspectClassName = classNames(
    "MyOrderListItem-Picpay",
    { loading },
    type,
    className
  );

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton-ticker" />
              <Skeleton className="ds-skeleton-title" />
              <Box className="ds-skeleton-footer">
                <Skeleton className="ds-skeleton-tag" />
              </Box>
            </Box>
            <Box className="ds-order-type">
              <Skeleton className="ds-skeleton-descriptions" />
              <Skeleton className="ds-skeleton-descriptions" />
            </Box>
            <Box className="ds-quantity">
              <Skeleton className="ds-skeleton-descriptions" />
              <Skeleton className="ds-skeleton-descriptions" />
            </Box>
            <Box className="ds-update">
              <Skeleton className="ds-skeleton-descriptions" />
              <Skeleton className="ds-skeleton-descriptions" />
            </Box>
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Box className="ds-container">
            <Box className="ds-card">
              <Box className="ds-box-icon-ticker">
                {Boolean(tickerImage) && (
                  <ImageTicker
                    tickerFallback={company}
                    src={tickerImage}
                    className="ds-icon-ticker"
                  />
                )}
              </Box>
              <Box className="ds-box-description">
                {Boolean(company) && (
                  <Box>
                    <Text className="ds-title">{company}</Text>
                  </Box>
                )}
                {Boolean(ticker) && (
                  <Box className="ds-box-ticker">
                    <Text className="ds-ticker">{ticker}</Text>
                  </Box>
                )}
              </Box>
            </Box>

            <Box className="ds-tag-container">
              <Link
                href={href}
                onClick={onClickArrow}
                className="ds-box-icon-tag"
                data-testid="my-order-list-item-click-arrow"
              >
                {Boolean(iconArrow) && iconArrow}
              </Link>
              {Boolean(labelTag) && (
                <TagStatus type={type} labelTag={labelTag} />
              )}
            </Box>
          </Box>
          {Boolean(orderTypeLabel && orderTypeValue) && (
            <Box className="ds-order-type">
              <Text className="ds-order-type-label">{orderTypeLabel}</Text>
              <Text className="ds-order-type-value">{orderTypeValue}</Text>
            </Box>
          )}
          {Boolean(quantityLabel && quantityValue) && (
            <Box className="ds-quantity">
              <Text className="ds-quantity-label">{quantityLabel}</Text>
              <Text className="ds-quantity-value">{quantityValue}</Text>
            </Box>
          )}
          {Boolean(updateLabel && updateValue) && (
            <Box className="ds-update">
              <Text className="ds-update-label">{updateLabel}</Text>
              <Text className="ds-update-value">{updateValue}</Text>
            </Box>
          )}
        </Box>
      );
    },
    [
      company,
      dataComponent,
      dataTestId,
      href,
      iconArrow,
      inspectClassName,
      labelTag,
      onClickArrow,
      orderTypeLabel,
      orderTypeValue,
      quantityLabel,
      quantityValue,
      ticker,
      tickerImage,
      type,
      updateLabel,
      updateValue,
    ]
  );

  return renderContent(error, loading);
}
