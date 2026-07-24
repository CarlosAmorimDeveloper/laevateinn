import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IItemMenu } from "./types";
export * from "./types";

/**
 * ItemMenu
 * @example
 *   <ItemMenu
      loading={false}
      selected={false}
      onClick={() => {}}
      title="Brazuca"
      region="br"
     />
 * @param loading atributo do tipo boolean.
 * @param title atributo do tipo string.
 * @param selected atributo do tipo boolean.
 * @param onClick atributo do tipo function.
 * @param region atributo do tipo select. Valores: 'br' | 'us'.
 * @returns retorna um JSX.Element.
 */

export function ItemMenu({
  loading = false,
  className,
  dataComponent = "ItemMenu",
  title,
  selected,
  onClick,
  region,
  dataTestId,
}: IItemMenu) {
  const inspectClassName = classNames(
    "ItemMenu-Phoenix",
    { loading },
    className
  );

  const selectedClassName = classNames(
    "ds-item-menu-indicator",
    {
      selected,
      us: region === "us",
      br: region === "br",
    },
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
            <Skeleton className="ds-item-menu-skeleton" />
          </Box>
        );
      }

      return (
        <Box
          onClick={onClick}
          data-component={dataComponent}
          dataTestId={dataTestId}
          className={inspectClassName}
        >
          <Text>{title}</Text>
          <Box className={selectedClassName} />
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      onClick,
      selectedClassName,
      title,
    ]
  );

  return renderContent(loading);
}
