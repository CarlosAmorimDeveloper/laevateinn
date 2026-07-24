import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IActiveBannerItemHeader } from "./types";
export * from "./types";

/**
 * Box
 * @example
 *   <ActiveBannerItemHeader
 *    href="https://www.google.com/"
      loading={false}
      id="1"
      image="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
      tickerFallback="j"
      onClick={() => {}}
 *  />
 * @param children atributo do tipo ReactNode.
 * @param href atributo do tipo string.
 * @param id atributo do tipo string.
 * @param image atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param onClick atributo do tipo MouseEventHandler.
 * @param tickerFallback atributo do tipo string.
 * @returns retorna um JSX.Element.
 */
export function ActiveBannerItemHeader({
  children,
  className,
  dataComponent = "ActiveBannerItemHeader",
  href = "",
  id,
  image,
  loading = false,
  onClick,
  tickerFallback,
  dataTestId,
}: IActiveBannerItemHeader) {
  const inspectClassName = classNames(
    "ActiveBannerItemHeader-Phoenix",
    { loading },
    className
  );

  const renderImage = useCallback(
    (loading?: boolean, image?: string) => {
      if (loading) {
        return (
          <Box
            className="ds-active-banner-top-skeleton-wrapper"
            data-testid={dataTestId}
          >
            <Skeleton className="ds-active-banner-top-skeleton-image" />
          </Box>
        );
      } else {
        return (
          <Box
            className="ds-active-banner-logo-wrapper"
            data-testid={dataTestId}
          >
            <ImageTicker
              className="ds-active-banner-top-image"
              src={image}
              tickerFallback={tickerFallback}
              borderTopLeftRadiusFallback={8}
              borderTopRightRadiusFallback={8}
              borderBottomLeftRadiusFallback={0}
              borderBottomRightRadiusFallback={0}
              borderRadiusFallback={0}
              heightFallback={62}
              widthFallback={150}
              height={96}
              width={150}
            />
          </Box>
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
        style={{
          color: "inherit",
          fontSize: "inherit",
          textDecoration: "none",
        }}
      >
        {renderImage(loading, image)}
        {children}
      </Link>
    );
  }, [
    children,
    dataComponent,
    dataTestId,
    href,
    id,
    image,
    inspectClassName,
    loading,
    onClick,
    renderImage,
  ]);

  return renderContent();
}
