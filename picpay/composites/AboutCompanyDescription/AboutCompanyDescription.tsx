import classNames from "classnames";
import { useCallback } from "react";
import ShowMore from "react-show-more";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { AboutCompanyDescriptionProps } from "../../../types/AboutCompanyDescription";
import "./styles.less";

/**
 * AboutCompanyDescription
 * @example
 *   <AboutCompanyDescription
       loading={false}
       linesToTruncate={3}
       moreText="Mostrar mais"
       lessText="Mostrar menos"
      >
          O LCA Banco Original é ideal para investidores que querem resultados a médio e longo prazo e assim ficarem bem estabilizados financeiramente e felizes.
     </AboutCompanyDescription>
 *
 * @param error atributo do tipo string. Valor padrão: ''.
 * @param loading atributo do tipo boolean.
 * @param className atributo do tipo string.
 * @param dataComponent atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @param linesToTruncate atributo do tipo number.
 * @param moreText atributo do tipo string.
 * @param lessText atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function AboutCompanyDescription({
  className,
  lessText = "Mostrar menos",
  children = "",
  dataComponent = "AboutCompanyDescription",
  dataTestId,
  error = "",
  linesToTruncate = 3,
  loading = false,
  moreText = "Mostrar mais",
}: AboutCompanyDescriptionProps) {
  const inspectClassName = classNames(
    "AboutCompanyDescription",
    { loading },
    className
  );

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Skeleton className="ds-skeleton-line-loading" />
          <Skeleton className="ds-skeleton-line-loading" />
          <Skeleton className="ds-skeleton-line-loading" />
        </Box>
      );
    }

    if (error) {
      return (
        <Text data-component={dataComponent} data-testid={dataTestId}>
          {error}
        </Text>
      );
    }

    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
      >
        <ShowMore
          lines={linesToTruncate}
          more={moreText}
          less={lessText}
          anchorClass="ds-show-more-text"
        >
          {children}
        </ShowMore>
      </Box>
    );
  }, [
    children,
    dataComponent,
    dataTestId,
    error,
    inspectClassName,
    lessText,
    linesToTruncate,
    loading,
    moreText,
  ]);

  return renderContent();
}
