import classNames from "classnames";
import { AnimatePresence } from "framer-motion";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { BoxAnimated } from "../../../src/components/primitives/BoxAnimated";
import { Link } from "../../../src/components/primitives/Link/Link";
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
      tag="JBSS3",
      ContentSubscription={() => (
         <TextDayVariation
        percentage="-0,05"
        value="R$ 1,00"
        variation="+35"
        hasIndicator={false}
        loading={false}
        sensitiveInfo={false}
        hasCurrencyIcon
        currency="br"
        spacing={0}
      />
      )}
 *  />
 * @param ContentSubscription atributo do callback, retornando um JSX Element.
 * @param onClick atributo do tipo MouseEventHandler.
 * @param href atributo do tipo string.
 * @param title atributo do tipo string.
 * @param tag atributo do tipo string.
 * @param icon atributo do tipo string.
 * @param bordered atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */
export function ActiveFilteredItem({
  bordered = true,
  className,
  ContentSubscription,
  dataComponent = "ActiveFilteredItem",
  href,
  icon,
  loading,
  onClick,
  tag,
  title,
  dataTestId,
}: IActiveFilteredItem) {
  const inspectClassName = classNames(
    "ActiveFilteredItem-Phoenix",
    { bordered },
    className
  );

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Skeleton
          width="100%"
          height={82}
          borderRadius={16}
          data-testid={dataTestId}
        />
      );
    }
    return (
      <AnimatePresence data-component={dataComponent}>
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
          <Link
            className="ds-active-filtered-link"
            onClick={onClick}
            href={href}
            style={{
              color: "inherit",
              fontSize: "inherit",
              textDecoration: "none",
            }}
          >
            <Box className="ds-query-part-container">
              <Box className="ds-icon-container">
                <ImageTicker
                  src={icon}
                  tickerFallback={title}
                  heightFallback={40}
                  widthFallback={40}
                  style={{ height: 40, width: 40 }}
                />
              </Box>
              <Box className="ds-left-stack-container">
                {tag && <Text className="ds-tag-container">{tag}</Text>}
                {title && <Text className="ds-stack-card-title">{title}</Text>}
              </Box>
            </Box>
            <ContentSubscription />
          </Link>
        </BoxAnimated>
      </AnimatePresence>
    );
  }, [
    ContentSubscription,
    dataComponent,
    dataTestId,
    href,
    icon,
    inspectClassName,
    loading,
    onClick,
    tag,
    title,
  ]);
  return renderContent();
}
