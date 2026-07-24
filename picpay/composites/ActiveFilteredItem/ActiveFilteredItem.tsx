import classNames from "classnames";
import { AnimatePresence } from "framer-motion";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { BoxAnimated } from "../../../src/components/primitives/BoxAnimated";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IActiveFilteredItem } from "./types";
export * from "./types";

/**
 * ActiveFilteredItem
 * @example
 *   <ActiveFilteredItem
 *    bordered={true}
      loading={false}
      icon={"https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"}
      title={`Bolsa Gringa`}
      region="br",
      tag="JBSS3",
      ContentSubscription={() => (
        <TextDayVariation percentage="-0,05" value="R$ 1,00" loading={false} />
      )}
 *  />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */

export function ActiveFilteredItem({
  bordered = true,
  icon,
  tag,
  title,
  loading,
  region,
  ContentSubscription,
  dataTestId,
}: IActiveFilteredItem) {
  const inspectClassName = classNames("ActiveFilteredItem-Picpay", {
    bordered,
  });
  const inspectTagClassName = classNames("ds-tag-container", {
    br: region === "br",
    us: region === "us",
  });

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box style={{ marginBottom: 8 }} data-testid={dataTestId}>
          <Skeleton width="100%" height={82} borderRadius={12} />
        </Box>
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
        >
          <Box className="ds-query-part-container">
            <Box className="ds-icon-container">
              <ImageTicker src={icon} tickerFallback={title} />
            </Box>
            <Box className="ds-left-stack-container">
              <Text className="ds-stack-card-title">{title}</Text>
              <Text className={inspectTagClassName}>{tag}</Text>
            </Box>
          </Box>
          <ContentSubscription />
        </BoxAnimated>
      </AnimatePresence>
    );
  }, [
    ContentSubscription,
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
