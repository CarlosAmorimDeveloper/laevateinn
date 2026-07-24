import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import "./styles.less";
import { IBannerDocument } from "./types";
export * from "./types";

/**
 * Button
 * @example
 * <BannerDocument
     iconHelp={HelpBoxGreen}
     imageBackground={ImageBackground}
   />

 * @param iconHelp icone acima do Title.
 * @param imageBackground referência a uma string de imagem de background.
 * @param children atributo do tipo ReactNode.
 * @param childrenHeading atributo do tipo ReactNode.
 * @returns retorna um JSX.Element.
 */
export function BannerDocument({
  className,
  dataComponent = "BannerDocument",
  iconHelp,
  imageBackground,
  children,
  childrenHeading,
  dataTestId,
}: IBannerDocument) {
  const inpectClassName = classNames("BannerDocument-Institutional", className);

  return (
    <Box
      data-component={dataComponent}
      className={inpectClassName}
      data-testid={dataTestId}
    >
      <Box
        className="ds-container"
        style={{ backgroundImage: `url(${imageBackground})` }}
      >
        <Box className="ds-section">
          <Image src={iconHelp} className="ds-icon-help" />
          {childrenHeading}
          {children}
        </Box>
      </Box>
    </Box>
  );
}
