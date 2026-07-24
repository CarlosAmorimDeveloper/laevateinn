import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IFilterButtonListItem } from "./types";
export * from "./types";

/**
 * FilterButtonListItem
 * @example
 *   <FilterButtonListItem
          {...item}
          selected={index === currentIndex}
          title={item.title}
          onClick={() => setCurrentIndex(index)}
        />
 * @param loading atributo do tipo boolean
 * @param title atributo do tipo string que define o texto para o botão.
 * @param selected atributo do tipo boolean, que é responsável pela mudança de cor ao selecionar botão.
 * @param type 'default' para tela de busca e 'thematic' para subhome e demais.
 * @param region 'br' | 'us' - Para o type 'thematic'
 * @param onClick atributo do tipo function.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function FilterButtonListItem({
  dataComponent = "FilterButtonListItem",
  className,
  loading = false,
  title,
  selected = false,
  region = "br",
  type = "default",
  onClick,
  dataTestId,
}: IFilterButtonListItem) {
  const inspectClassName = classNames(
    "FilterButtonListItem-Picpay",
    { loading, selected },
    region,
    type,
    className
  );

  const renderContent = useCallback(
    (loading: boolean, title: string) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Skeleton className="ds-skeleton-container" />
          </Box>
        );
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          onClick={onClick}
          data-testid="filter-button-list-item-on-click"
        >
          <Text className={inspectClassName}>{title}</Text>
        </Box>
      );
    },
    [inspectClassName, dataComponent, onClick, dataTestId]
  );

  return renderContent(loading, title);
}
