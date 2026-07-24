import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IExploreListItem } from "./types";
export * from "./types";

/**
 * ExploreListItem
 * @example
 *   <ExploreListItem
      loading={false}
      notification="12"
      title="Bolsa"
      description="Brazuca"
      iconName={<BagBr.Web width={45} height={29} fill={"#000"} />}
      onClick={() => alert("Click")}
     />
 * @param loading atributo do tipo boolean.
 * @param notification atributo do tipo string para quantidade de notificações.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param iconName atributo do tipo ReactNode, que renderiza o ícone.
 * @param onClick atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function ExploreListItem({
  className,
  dataComponent = "ExploreListItem",
  loading = false,
  notification,
  title,
  description,
  iconName,
  onClick,
  dataTestId,
}: IExploreListItem) {
  const inspectClassName = classNames(
    "ExploreListItem-Phoenix",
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
            dataTestId={dataTestId}
          >
            <Skeleton className="ds-item-skeleton" />
          </Box>
        );
      }
      return (
        <>
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            dataTestId={dataTestId}
            onClick={onClick}
          >
            <Box className="ds-box-notification">
              {Boolean(notification) && (
                <Box className="ds-item-notification">{notification}</Box>
              )}
            </Box>
            <>{Boolean(iconName) && <>{iconName}</>}</>
            <Text className="ds-item-title">{Boolean(title) && title}</Text>
            <Text className="ds-item-description">
              {Boolean(description) && description}
            </Text>
          </Box>
        </>
      );
    },
    [
      dataComponent,
      dataTestId,
      description,
      iconName,
      inspectClassName,
      notification,
      onClick,
      title,
    ]
  );

  return renderContent(loading);
}
