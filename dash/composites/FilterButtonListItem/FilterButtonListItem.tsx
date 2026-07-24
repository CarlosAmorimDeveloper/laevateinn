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
      <FilterButtonListItem
        selected={index === currentIndex}
        title="Botão 1"
        onClick={() => setCurrentIndex(index)}
        pointerColor="#00CC00"
      />
 * @param loading atributo do tipo boolean
 * @param title atributo do tipo string que define o texto para o botão.
 * @param selected atributo do tipo boolean, que é responsável pela mudança de cor ao selecionar botão.
 * @param pointerColor renderiza a cor do pointer. Se informado, será incrementado um circulo indicador quando o botão for selecionado.
 * @returns retorna um JSX.Element.
 */

export function FilterButtonListItem({
  dataComponent = "FilterButtonListItem",
  className,
  loading = false,
  title,
  selected = false,
  onClick = () => {},
  pointerColor,
  dataTestId,
}: IFilterButtonListItem) {
  const inspectClassName = classNames(
    "FilterButtonListItem-Dash",
    { loading, selected },
    className
  );

  const renderContent = useCallback(
    (loading: boolean, title: string) => {
      if (loading) {
        return (
          <Skeleton
            width={90}
            height={34}
            borderRadius={36}
            data-testid={dataTestId}
          />
        );
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          onClick={onClick}
          data-testid={dataTestId}
        >
          <Text>{title}</Text>
          {selected && pointerColor && (
            <Box
              className="ds-pointer"
              style={{ backgroundColor: pointerColor }}
            />
          )}
        </Box>
      );
    },
    [
      inspectClassName,
      dataComponent,
      onClick,
      dataTestId,
      selected,
      pointerColor,
    ]
  );

  return renderContent(loading, title);
}
