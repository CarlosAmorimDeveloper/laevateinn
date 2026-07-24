import { AvatarFilled } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IAvatar } from "./types";
export * from "./types";

/**
 * Avatar
 * @example
 *   <Avatar
      loading= {false}
      image= {mockedImage}
      height= {100}
      width= {100}
      borderRadius= {12}
      error={""}
      fallback={AvatarFilled}
    />
 * @param image atributo do tipo string.
 * @param height atributo do tipo number.
 * @param width atributo do tipo number.
 * @param borderRadius atributo do tipo number.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param fallback atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function Avatar({
  borderRadius,
  className,
  dataComponent = "Avatar",
  error = "",
  fallback = AvatarFilled,
  height,
  image,
  loading = false,
  width,
  dataTestId,
}: IAvatar) {
  const inspectClassName = classNames("Avatar-Dash", { loading }, className);

  const isFallbackString = typeof fallback === "string";

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      function onError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
        if (isFallbackString) {
          e.currentTarget.src = fallback;
        }
      }

      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton
              height={height}
              width={width}
              borderRadius={borderRadius}
            />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }

      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          {Boolean(image) ? (
            <Image
              alt=""
              className="ds-avatar-image"
              src={image}
              height={height}
              width={width}
              style={{
                borderRadius: borderRadius,
              }}
              onError={onError}
            />
          ) : (
            <Image
              alt=""
              className="ds-avatar-image"
              src={isFallbackString ? fallback : ""}
              height={height}
              width={width}
              style={{
                borderRadius: borderRadius,
              }}
              onError={onError}
            />
          )}
        </Box>
      );
    },
    [
      borderRadius,
      dataComponent,
      dataTestId,
      fallback,
      height,
      image,
      inspectClassName,
      isFallbackString,
      width,
    ]
  );

  return renderContent(error, loading);
}
