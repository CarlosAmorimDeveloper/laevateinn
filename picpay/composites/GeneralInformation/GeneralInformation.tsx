import { Heart, HeartFilled } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import { TextPercentVariation } from "../TextPercentVariation/TextPercentVariation";
import "./styles.less";
import { IGeneralInformation } from "./types";
export * from "./types";

/**
 * GeneralInformation
 * @example
 *   <GeneralInformation
     loading={false}
     src="https://logodownload.org/wp-content/uploads/2019/10/alpargatas-logo.png"
     imageFallback="Alpargatas"
     tickerName="Alpargatas"
     ticker="ALPA4"
     price="R$ 62,35"
     percentVariation="+0,41%"
     region="br"
     isFavorite={false}
     onHeartClick={() => {}}
     />
 * @param imageFallback atributo do tipo string que renderiza a primeira letra do que for passado.
 * @param isFavorite atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @param onHeartClick atributo do tipo function.
 * @param percentVariation atributo do tipo string.
 * @param price atributo do tipo string.
 * @param region atributo do tipo select. Valor default: 'BR'.
 * @param src atributo do tipo string.
 * @param ticker atributo do tipo string.
 * @param tickerName atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function GeneralInformation({
  className,
  dataComponent = "GeneralInformation",
  imageFallback,
  isFavorite,
  loading,
  loadingSubscription,
  onHeartClick,
  percentVariation,
  price,
  region = "br",
  src,
  ticker,
  tickerName,
  dataTestId,
}: IGeneralInformation) {
  const inspectClassName = classNames(
    "GeneralInformation-Picpay",
    className,
    { loading },
    region
  );

  const renderFavoriteIcon = useCallback(() => {
    if (isFavorite) {
      return (
        <HeartFilled.Web
          data-testid="general-information-heart-click"
          onClick={onHeartClick}
        />
      );
    } else {
      return (
        <Heart.Web
          data-testid="general-information-heart-click"
          onClick={onHeartClick}
        />
      );
    }
  }, [isFavorite, onHeartClick]);

  const renderContent = useCallback(
    (loading?: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton-logo" />
            <Skeleton className="ds-skeleton-name" />
            <Skeleton className="ds-skeleton-ticker" />
            <Skeleton className="ds-skeleton-price" />
            <Skeleton className="ds-skeleton-variation" />
          </Box>
        );
      }

      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Box className="ds-favorite-wrapper">
            <Box style={{ width: 20 }} />
            <Box className="ds-image-ticker-wrapper">
              <ImageTicker
                src={src}
                height={24}
                width={24}
                tickerFallback={imageFallback}
              />
            </Box>

            {onHeartClick && renderFavoriteIcon()}
          </Box>

          {Boolean(tickerName) && <Text className="ds-name">{tickerName}</Text>}
          {Boolean(ticker) && (
            <Box className="ds-ticker-wrapper">
              <Text className="ds-ticker">{ticker}</Text>
            </Box>
          )}
          {Boolean(price) && <Text className="ds-price">{price}</Text>}
          {Boolean(percentVariation) && (
            <Box className="ds-variation-wrapper">
              <TextPercentVariation
                hasLeftIcon
                percentageDayVariation={percentVariation}
                loading={loadingSubscription || loading}
                iconType="pointer"
              />
            </Box>
          )}
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      imageFallback,
      inspectClassName,
      loadingSubscription,
      onHeartClick,
      percentVariation,
      price,
      renderFavoriteIcon,
      src,
      ticker,
      tickerName,
    ]
  );

  return renderContent(loading);
}
