import { Heart, HeartFilled, MenuEdit } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { AnimatePresence } from "framer-motion";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { BoxAnimated } from "../../../src/components/primitives/BoxAnimated";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import { TextPercentVariation } from "../TextPercentVariation/TextPercentVariation";
import "./styles.less";
import { IActiveFilteredItemFavorite } from "./types";
export * from "./types";

/**
 * ActiveFilteredItemFavorite
 * @example
 *   <ActiveFilteredItemFavorite
 *    bordered=true
 *    icon="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
 *    isEditing={false}
 *    isFavorite={false}
 *    loading={false}
 *    loadingSubscription={false}
 *    onHeartClick={() => {}}
 *    percentual="3,26%"
 *    region="br"
 *    tag="JBSS3"
 *    title=`Bolsa Gringa`
 *    value="$ 142,70"

 *  />

 * @param bordered atributo do tipo boolean.
 * @param icon atributo do tipo string.
 * @param isEditing atributo do tipo boolean.
 * @param isFavorite atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @param loadingSubscription atributo do tipo boolean.
 * @param onHeartClick atributo do tipo function.
 * @param percentual atributo do tipo string.
 * @param region atributo do tipo select. Valores: 'br' | 'us'.
 * @param tag atributo do tipo string.
 * @param title atributo do tipo string.
 * @param value atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ActiveFilteredItemFavorite({
  className,
  bordered = true,
  icon,
  isEditing,
  isFavorite,
  loading,
  loadingSubscription,
  onHeartClick,
  percentual,
  region,
  tag,
  title,
  value,
  onClick,
  dataTestId,
  dataComponent = "ActiveFilteredItemFavorite",
}: IActiveFilteredItemFavorite) {
  const inspectClassName = classNames(
    "ActiveFilteredItemFavorite-Picpay",
    {
      bordered,
    },
    className
  );
  const inspectTagClassName = classNames("ds-tag-container-favorite", {
    br: region === "br",
    us: region === "us",
  });

  const renderFavoriteIcon = useCallback(() => {
    return (
      <Box className="ds-favorite-icon">
        {isFavorite ? (
          <HeartFilled.Web
            data-testid="active-filtered-item-favorite-heart-click"
            onClick={onHeartClick}
            width={20}
            height={18}
          />
        ) : (
          <Heart.Web
            data-testid="active-filtered-item-favorite-heart-click"
            onClick={onHeartClick}
            width={20}
            height={18}
          />
        )}
      </Box>
    );
  }, [isFavorite, onHeartClick]);

  const renderValues = useCallback(() => {
    if (isEditing) {
      return (
        <BoxAnimated
          initial={{ display: "none", opacity: 0 }}
          animate={isEditing ? "open" : "closed"}
          variants={{
            open: {
              opacity: 1,
              transition: {
                duration: 0.3,
                ease: "easeIn",
              },
              display: "flex",
            },
            closed: {
              opacity: 0,
              transition: { duration: 0.3, ease: "easeInOut" },
              transitionEnd: { display: "none" },
            },
          }}
        >
          <>{onHeartClick && renderFavoriteIcon()}</>
          <Box className="ds-right-editing-icon">
            <MenuEdit.Web width={20} height={7} fill="#898989" />
          </Box>
        </BoxAnimated>
      );
    }
    return (
      <AnimatePresence>
        <BoxAnimated
          initial={{
            opacity: 0,
            display: "none",
            flex: 0,
            maxWidth: "40%",
            justifyContent: "normal",
          }}
          animate={{
            transition: { ease: "easeIn", duration: 0.3 },
            opacity: 1,
            display: "flex",
            flex: 1,
            maxWidth: "40%",
            justifyContent: "flex-end",
          }}
        >
          <Box className="ds-right-container">
            {loadingSubscription ? (
              <Box className="ds-right-skeleton-wrapper">
                <Skeleton height={21} width={74} borderRadius={4} />
              </Box>
            ) : (
              value && <Text className="ds-stack-card-value">{value}</Text>
            )}

            <TextPercentVariation
              percentageDayVariation={percentual}
              iconType="pointer"
              hasLeftIcon={Boolean(percentual)}
              loading={loadingSubscription}
            />
          </Box>

          <>{onHeartClick && renderFavoriteIcon()}</>
        </BoxAnimated>
      </AnimatePresence>
    );
  }, [
    isEditing,
    loadingSubscription,
    onHeartClick,
    percentual,
    renderFavoriteIcon,
    value,
  ]);

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Skeleton
          data-testid={dataTestId}
          width="100%"
          height={82}
          borderRadius={12}
        />
      );
    }
    return (
      <AnimatePresence data-testid={dataTestId}>
        <BoxAnimated
          initial={{
            opacity: 0,
            display: "none",
          }}
          animate={{
            display: "flex",
            transition: { ease: "easeIn", duration: 0.3 },
            opacity: 1,
          }}
          className={inspectClassName}
          data-testid={dataTestId}
          data-component={dataComponent}
        >
          <Box
            className="ds-query-part-container"
            onClick={onClick}
            data-testid="active-filtered-item-favorite-click"
          >
            <Box className="ds-icon-container">
              <ImageTicker src={icon} tickerFallback={title} />
            </Box>
            <Box className="ds-left-stack-container">
              {title && <Text className="ds-stack-card-title">{title}</Text>}
              {tag && <Text className={inspectTagClassName}>{tag}</Text>}
            </Box>
          </Box>
          <AnimatePresence>{renderValues()}</AnimatePresence>
        </BoxAnimated>
      </AnimatePresence>
    );
  }, [
    dataComponent,
    dataTestId,
    icon,
    inspectClassName,
    inspectTagClassName,
    loading,
    onClick,
    renderValues,
    tag,
    title,
  ]);
  return renderContent();
}
