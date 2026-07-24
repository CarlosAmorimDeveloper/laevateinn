import { DonutBr, DonutUs } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Region } from "../../../types/region";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IHighlightTopItem } from "./types";
export * from "./types";

/**
 * HighlightTopItem
 * @example
 *   <HighlightTopItem
      currency='br'
      image='http://'
      onClick={() => alert('highlight')}
      loading
    >
    {children}
    </HighlightTopItem>

 * @param children atributo do tipo ReactNode.
 * @param currency atributo do tipo Region. Valores: 'br' | 'us'.
 * @param id atributo do tipo string ou number.
 * @param image atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param onClick atributo do tipo function para o card inteiro.
 * @returns retorna um JSX.Element.
 */

export function HighlightTopItem({
  children,
  className,
  currency,
  dataComponent = "HighlightTopItem",
  id,
  image,
  loading = false,
  onClick,
  tickerFallback,
  href = "",
  dataTestId,
}: IHighlightTopItem) {
  const inspectClassName = classNames(
    "HighlightTopItem-Phoenix",
    { loading },
    className
  );

  function nameIcon(currency?: Region) {
    if (currency === "br") {
      return <DonutBr.Web height={48} width={48} />;
    } else if (currency === "us") {
      return <DonutUs.Web height={48} width={48} />;
    } else {
      return <DonutBr.Web height={48} width={48} />;
    }
  }

  const renderDonnut = useCallback((currency?: Region) => {
    return <Box className="ds-highlight-upside-icon">{nameIcon(currency)}</Box>;
  }, []);

  const renderImage = useCallback(
    (loading?: boolean, image?: string) => {
      if (loading) {
        return (
          <Box
            className="ds-highlight-top-skeleton-wrapper"
            data-testid={dataTestId}
          >
            <Skeleton className="ds-highlight-top-skeleton-image" />
          </Box>
        );
      } else {
        return (
          <ImageTicker
            className="ds-highlight-top-image"
            src={image}
            tickerFallback={tickerFallback}
            borderTopLeftRadiusFallback={15.3}
            borderTopRightRadiusFallback={15.3}
            borderBottomLeftRadiusFallback={0}
            borderBottomRightRadiusFallback={0}
            borderRadiusFallback={0}
            heightFallback={102}
            widthFallback={221}
            height={176}
            width={221}
          />
        );
      }
    },
    [dataTestId, tickerFallback]
  );

  const renderContent = useCallback(() => {
    return (
      <Link
        href={href}
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
        key={id}
        onClick={onClick}
      >
        {renderImage(loading, image)}
        <Box className="ds-highlight-upside-icon">
          {!loading && currency && renderDonnut(currency)}
        </Box>
        {children}
      </Link>
    );
  }, [
    children,
    currency,
    dataComponent,
    dataTestId,
    href,
    id,
    image,
    inspectClassName,
    loading,
    onClick,
    renderDonnut,
    renderImage,
  ]);

  return renderContent();
}
