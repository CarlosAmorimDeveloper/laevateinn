import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IActiveBannerItem } from "./types";
export * from "./types";
/**
 * Box
 * @example
 *   <ActiveBannerItem
 *    loading={false}
      icon={"https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"}
      title="Bolsa Gringa"
      region="br"
      tag="JBSS3"
      ContentSubscription={() => (
        <TextDayVariation percentage="-0,05" value="R$ 1,00" loading={false} />
      )}
 *  />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */

export function ActiveBannerItem({
  className,
  ContentSubscription,
  dataComponent = "ActiveBannerItem",
  icon,
  loading,
  region,
  tag,
  title,
  dataTestId,
}: IActiveBannerItem) {
  const inspectClassName = classNames(
    "ActiveBannerItem-Picpay",
    { loading },
    className
  );
  const inspectTagClassName = classNames(
    "ds-tag-container",
    {
      br: region === "br",
      us: region === "us",
    },
    className
  );

  const renderContent = useCallback(() => {
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
      >
        <Box>
          <Box className="ds-highlight-icon-container">
            {loading ? (
              <Skeleton data-testid={dataTestId} height={40} width={40} />
            ) : (
              <ImageTicker src={icon} tickerFallback={title} />
            )}
          </Box>
          {loading ? (
            <Skeleton data-testid={dataTestId} className="ds-loading" />
          ) : (
            <>
              <Text className="ds-highlight-title">{title}</Text>
              <Text className={inspectTagClassName}>{tag}</Text>
            </>
          )}
        </Box>
        <ContentSubscription />
      </Box>
    );
  }, [
    ContentSubscription,
    dataComponent,
    dataTestId,
    icon,
    inspectClassName,
    inspectTagClassName,
    loading,
    tag,
    title,
  ]);
  return renderContent();
}
