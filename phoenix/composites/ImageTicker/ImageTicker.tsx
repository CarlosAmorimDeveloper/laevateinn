import classNames from "classnames";
import { useCallback, useEffect, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IImageTicker } from "./types";
export * from "./types";

/**
 * ImageTicker
 * @example
 *   <ImageTicker
       src="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
       tickerFallback="j"
    />
 * @param borderBottomLeftRadiusFallback atributo do tipo number.
 * @param borderBottomRightRadiusFallback atributo do tipo number.
 * @param borderRadiusFallback atributo do tipo number.
 * @param borderTopLeftRadiusFallback atributo do tipo number.
 * @param borderTopRightRadiusFallback atributo do tipo number.
 * @param height atributo do tipo string ou number.
 * @param heightFallback atributo do tipo number.
 * @param src atributo do tipo string.
 * @param tickerFallback atributo do tipo string.
 * @param width atributo do tipo string ou number.
 * @param widthFallback atributo do tipo number.
 * @returns retorna um JSX.Element.
 */

export function ImageTicker({
  borderBottomLeftRadiusFallback,
  borderBottomRightRadiusFallback,
  borderRadiusFallback = 8,
  borderTopLeftRadiusFallback,
  borderTopRightRadiusFallback,
  className,
  dataComponent = "ImageTicker",
  heightFallback = 18,
  src,
  tickerFallback,
  widthFallback,
  height = 40,
  width = 40,
  dataTestId,
  ...props
}: IImageTicker) {
  const inspectClassName = classNames("ImageTicker-Phoenix", className);
  const [isOnErrorImage, setIsOnErrorImage] = useState(false);

  useEffect(() => {
    setIsOnErrorImage(false);
  }, [src]);

  const renderImage = useCallback(() => {
    if (src === "" || !src || (src !== "" && isOnErrorImage)) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
          style={{
            borderRadius: borderRadiusFallback || undefined,
            borderTopLeftRadius: borderTopLeftRadiusFallback || undefined,
            borderTopRightRadius: borderTopRightRadiusFallback || undefined,
            borderBottomLeftRadius: borderBottomLeftRadiusFallback || undefined,
            borderBottomRightRadius:
              borderBottomRightRadiusFallback || undefined,
            height: height,
            width: width,
          }}
        >
          <Text style={{ fontSize: heightFallback, fontWeight: "bold" }}>
            {tickerFallback && tickerFallback[0].toUpperCase()}
          </Text>
        </Box>
      );
    }
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        style={{ height: height, width: width }}
        data-testid={dataTestId}
      >
        <Image
          {...props}
          height={height}
          width={width}
          className="ds-image"
          src={src}
          onError={() => setIsOnErrorImage(true)}
        />
      </Box>
    );
  }, [
    borderBottomLeftRadiusFallback,
    borderBottomRightRadiusFallback,
    borderRadiusFallback,
    borderTopLeftRadiusFallback,
    borderTopRightRadiusFallback,
    dataComponent,
    dataTestId,
    height,
    heightFallback,
    inspectClassName,
    isOnErrorImage,
    props,
    src,
    tickerFallback,
    width,
  ]);

  return renderImage();
}
