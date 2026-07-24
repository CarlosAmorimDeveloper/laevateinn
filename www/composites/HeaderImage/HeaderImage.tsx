import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import "./styles.less";
import { IHeaderImage } from "./types";
export * from "./types";

/**
 * HeaderImage
 * @example
 *   <HeaderImage src='http'>
       <Heading
         title='title'
         description='description'
         titleAlign="left"
         descriptionAlign="left"
         hasOpacity={true}
       />
     </HeaderImage>
 * @param src atributo do tipo string.
 * @param children atributo do tipo ReactNode.
 * @param hasOpacity atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export function HeaderImage({
  children,
  className,
  dataComponent = "HeaderImage",
  hasOpacity = true,
  src,
  alt,
  loading = "eager",
  dataTestId,
}: IHeaderImage) {
  const inspectClassName = classNames(
    "HeaderImage-Institutional",
    { hasOpacity },
    className
  );

  const renderContent = useCallback(() => {
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
      >
        <Image
          className="ds-header-image"
          src={src}
          alt={alt}
          loading={loading}
        />
        {children}
      </Box>
    );
  }, [
    alt,
    children,
    dataComponent,
    dataTestId,
    inspectClassName,
    loading,
    src,
  ]);

  return renderContent();
}
