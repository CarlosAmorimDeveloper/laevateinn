import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IDocumentsItem } from "./types";
export * from "./types";

/**
 * DocumentsItem
 * @example
 *   <DocumentsItem
        title="Termos e Condições de Uso"
        hasBottomLine={false}
        hasTopLine={false}
        error=""
        loading={false}
    />
 * @param title atributo do tipo string.
 * @param hasBottomLine atributo do tipo boolean.
 * @param hasTopLine atributo do tipo boolean.
 * @param href atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function DocumentsItem({
  error = "",
  loading = false,
  className,
  dataComponent = "DocumentsItem",
  title,
  hasTopLine = false,
  hasBottomLine = false,
  children,
  dataTestId,
}: IDocumentsItem) {
  const inspectClassName = classNames(
    "DocumentsItem-Institutional",
    { loading, hasTopLine, hasBottomLine },
    className
  );
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            dataTestId={dataTestId}
          >
            <Box className="ds-container">
              <Skeleton className="ds-skeleton" />
            </Box>
          </Box>
        );
      }
      if (error) {
        return <Text dataTestId={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Box className="ds-container">
            {children}
            {title}
          </Box>
        </Box>
      );
    },
    [children, dataComponent, dataTestId, inspectClassName, title]
  );

  return renderContent(error, loading);
}
