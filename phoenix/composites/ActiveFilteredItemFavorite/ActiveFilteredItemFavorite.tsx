import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { ActiveFilteredItem } from "../ActiveFilteredItem";
import "./styles.less";
import { IActiveFilteredItemFavorite } from "./types";
export * from "./types";

/**
 * ActiveFilteredItemFavorite
 * @example
 *   <ActiveFilteredItemFavorite
 *    heartIcon={<Heart.Web fill="#00CB00" height={12} width={13} />}
 *    onClickHeart={() => {}}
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
 * @param heartIcon atributo do tipo JSX.Element.
 * @param onClickHeart atributo do tipo MouseEventHandler
 * @param onClick atributo do tipo MouseEventHandler.
 * @param href atributo do tipo string.
 * @param title atributo do tipo string.
 * @param tag atributo do tipo string.
 * @param icon atributo do tipo string.
 * @param bordered atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export function ActiveFilteredItemFavorite({
  className,
  dataComponent = "ActiveFilteredItemFavorite",
  heartIcon,
  onClickFavorite,
  dataTestId,
  ...props
}: IActiveFilteredItemFavorite) {
  const inspectClassName = classNames(
    "ActiveFilteredItemFavorite-Phoenix",
    { loading: props.loading },
    className
  );
  const renderContent = useCallback(() => {
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
      >
        <ActiveFilteredItem className="ds-favorite-item" {...props} />
        {onClickFavorite && (
          <Box
            onClick={onClickFavorite}
            data-testid={dataTestId}
            className="ds-favorite-heart-wrapper"
          >
            {heartIcon}
          </Box>
        )}
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    heartIcon,
    inspectClassName,
    onClickFavorite,
    props,
  ]);

  return renderContent();
}
