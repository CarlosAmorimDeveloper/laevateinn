import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { ButtonReact } from "../../../src/components/primitives/ButtonReact";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { IButtonFilter } from "./types";
export * from "./types";

/**
 * ButtonFilter
 * @example
 *   <ButtonFilter
      loading={false}
      isSelected>Bolsa Brazuca
     </ButtonFilter>
 * @param loading atributo do tipo boolean.
 * @param isSelected atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export function ButtonFilter({
  loading = false,
  dataComponent = "ButtonFilter",
  className,
  isSelected,
  dataTestId,
  ...props
}: IButtonFilter) {
  const inspectClassName = classNames(
    "ButtonFilter-Phoenix",
    { loading, isSelected: isSelected },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Skeleton className="ds-button-filter-skeleton" />
        </Box>
      );
    }

    return (
      <ButtonReact
        data-component={dataComponent}
        className={inspectClassName}
        dataTestId={dataTestId}
        {...props}
      >
        {props.children}
      </ButtonReact>
    );
  }, [dataComponent, dataTestId, inspectClassName, loading, props]);

  return renderContent();
}
