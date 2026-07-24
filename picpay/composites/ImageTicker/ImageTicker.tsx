import classNames from "classnames";
import React, { useCallback, useEffect, useState } from "react";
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
 * @param heightFallback atributo do tipo number.
 * @param src atributo do tipo string.
 * @param tickerFallback atributo do tipo string.
 * @param widthFallback atributo do tipo number.
 * @returns retorna um JSX.Element.
 */

export function ImageTicker({
  borderBottomLeftRadiusFallback,
  borderBottomRightRadiusFallback,
  borderRadiusFallback,
  borderTopLeftRadiusFallback,
  borderTopRightRadiusFallback,
  className,
  dataComponent = "ImageTicker",
  heightFallback = 18,
  src,
  tickerFallback,
  widthFallback,
  dataTestId,
  ...props
}: IImageTicker) {
  const inspectClassName = classNames("ImageTicker-Picpay", className);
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
          }}
        >
          <Text style={{ fontSize: heightFallback, fontWeight: "bold" }}>
            {tickerFallback && tickerFallback[0].toUpperCase()}
          </Text>
        </Box>
      );
    }
    return (
      <Box data-component={dataComponent} className={inspectClassName}>
        <Image
          {...props}
          data-testid="image-ticker-on-error"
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
    heightFallback,
    inspectClassName,
    isOnErrorImage,
    props,
    src,
    tickerFallback,
    dataTestId,
  ]);

  return renderImage();
}
