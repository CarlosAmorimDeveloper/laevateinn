import { Heart, HeartFilled, QuestionCircle } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { useCallback } from "react";
import { GeneralInformationFixedIncomeProps } from "../../../types/GeneralInformationFixedIncome";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { ImageTicker } from "../ImageTicker";

/**
 * GeneralInformationFixedIncome
 * @example
 *   <GeneralInformationFixedIncome
        loading={false}
        isFavorite={false}
        priceTitle="LCA Banco Original"
        price="R$ 2.16509"
        fixedIncomePercentage="IPCA + 1395%"
        description="Mínimo pra investir"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn92d2BEK-dbd5yy2LkGr5Co6TDWcOar-TyS_LQslnqVGkTdUzvuGVvLbF1qOMmDZnsKc&usqp=CAU"
        imageFallback="LCA Banco Original"
        onHeartClick={() => {}}
        onInfoClick={() => {}}
    />
 * @param loading atributo do tipo boolean.
 * @param isFavorite atributo do tipo boolean.
 * @param priceTitle atributo do tipo string.
 * @param price atributo do tipo string.
 * @param fixedIncomePercentage atributo do tipo string.
 * @param description atributo do tipo string.
 * @param src atributo do tipo string.
 * @param imageFallback atributo do tipo string.
 * @param onHeartClick atributo do MouseEventHandler.
 * @param onInfoClick atributo do MouseEventHandler.
 * @param datatestId atributo do MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function GeneralInformationFixedIncome({
  className,
  dataComponent = "GeneralInformationFixedIncome",
  dataTestId,
  loading,
  imageFallback,
  isFavorite,
  onHeartClick,
  price,
  src,
  onInfoClick,
  priceTitle,
  fixedIncomePercentage,
  description,
}: GeneralInformationFixedIncomeProps) {
  const inspectClassName = classNames(
    "GeneralInformationFixedIncome-Picpay",
    { loading },
    className
  );

  const renderFavoriteIcon = useCallback(() => {
    if (isFavorite) {
      return (
        <HeartFilled.Web
          data-testid="general-information-fixed-income-click"
          onClick={onHeartClick}
        />
      );
    } else {
      return (
        <Heart.Web
          data-testid="general-information-fixed-income-click"
          onClick={onHeartClick}
        />
      );
    }
  }, [isFavorite, onHeartClick]);

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-testid={dataTestId}
          data-component={dataComponent}
        >
          <Box style={{ width: "100%", height: 20 }} />
          <Box className="ds-income-fixed-wrapper">
            <Skeleton className="ds-skeleton-image" />
            <Skeleton className="ds-skeleton-price-title" />
            <Skeleton className="ds-skeleton-fixed-income-percentage" />
            <Skeleton className="ds-skeleton-description" />
            <Skeleton className="ds-skeleton-price" />
          </Box>
        </Box>
      );
    }

    return (
      <Box
        className={inspectClassName}
        data-tesid={dataTestId}
        data-component={dataComponent}
      >
        <Box className="ds-icon-wrapper">
          <QuestionCircle.Web
            fill="#333333"
            width={20}
            height={20}
            onClick={onInfoClick}
          />

          {onHeartClick && renderFavoriteIcon()}
        </Box>

        <Box className="ds-income-fixed-wrapper">
          <ImageTicker
            src={src}
            widthFallback={56}
            heightFallback={56}
            tickerFallback={imageFallback}
            className="ds-image"
          />

          {Boolean(priceTitle) && (
            <Text className="ds-price-title">{priceTitle}</Text>
          )}
          {Boolean(fixedIncomePercentage) && (
            <Text className="ds-fixed-income-percentage">
              {fixedIncomePercentage}
            </Text>
          )}
          {Boolean(description) && (
            <Text className="ds-description">{description}</Text>
          )}
          {Boolean(price) && <Text className="ds-price">{price}</Text>}
        </Box>
      </Box>
    );
  }, [
    loading,
    inspectClassName,
    dataTestId,
    dataComponent,
    onInfoClick,
    onHeartClick,
    renderFavoriteIcon,
    src,
    imageFallback,
    priceTitle,
    fixedIncomePercentage,
    description,
    price,
  ]);

  return renderContent();
}
