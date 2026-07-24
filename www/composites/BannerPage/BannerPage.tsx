import { BannerPageProps } from "./types";

import classNames from "classnames";
import { Image } from "../../../src/components/primitives/Image";
import "./styles.less";
export * from "./types";

/**
 * @example
 * <BannerPage
 *   imageUrl={mockedImage}
 *   floatImageUrl={mockedFloatImage}
 *   contentPosition="LEFT"
 * >
 *   <Heading
 *      description="Investir pode ser mais simples do que você imagina e estamos aqui para te ajudar nesta jornada"
 *      descriptionAlign="start"
 *      descriptionFontSize={20}
 *      textSpacing={24}
 *      themeMode="dark"
 *      title="Aqui não tem complicaçã"
 *      titleAlign="start"
 *      titleFontSize={48}
 *   />
 * </BannerPage>
 */
export const BannerPage = ({
  children,
  imageUrl,
  floatImageUrl,
  contentPosition = "LEFT",
  className,
  dataComponent = "BannerPage",
  imgLoading = "eager",
  alt = "",
  dataTestId,
}: BannerPageProps): JSX.Element => {
  const inpectClassName = classNames("BannerPage-Institutional", className);

  return (
    <section
      data-component={dataComponent}
      data-testid={dataTestId}
      className={[
        inpectClassName,
        "ds-bannerpage-container-Institutional",
        contentPosition !== "LEFT" ? "ds-content-to-right" : null,
      ].join(" ")}
    >
      <picture>
        {imageUrl && (
          <Image
            src={imageUrl}
            aria-label="Imagem"
            alt={alt}
            loading={imgLoading}
          />
        )}
        {floatImageUrl && (
          <Image
            src={floatImageUrl}
            alt={alt}
            className="ds-bannerpage-float-image"
            loading={imgLoading}
          />
        )}
      </picture>
      <aside>{children}</aside>
    </section>
  );
};
