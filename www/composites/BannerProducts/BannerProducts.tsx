import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import {
  LineBanner,
  LineBannerMobile,
  PhoneBanner,
  PhoneBannerMobile,
} from "../../Icons";
import "./styles.less";
import { IBannerProducts } from "./types";
export * from "./types";

/**
 * BannerProducts
 * @example
 *   <BannerProducts
        loading={false}
        error=""
        aheadIconMobile={PhoneBannerMobile}
        aheadIconWeb={PhoneBanner}
        behindIconMobile={LineBannerMobile}
        behindIconWeb={LineBanner}
        children=(
          <Box style={{ alignSelf: "center", paddingRight: 112, zIndex: 99 }}>
            <Heading
              themeMode="dark"
              title="Os melhores produtos. Bora investir? "
              description="De ações brazucas aos melhores CDBs, de fundos imobiliários a ações gringas, de ETF e BDR ao Tesouro Direto. Temos tudo para você."
            />
            <Box
              style={{
                justifyContent: "center",
                alignItems: "center",
                display: "flex",
              }}
            >
              <Button
                href=""
                mode="secondary"
                style={{ width: 180, marginTop: 40 }}
                onClick={() => alert("clicou")}
              >
                Ver todos
                <Image src={ArrowRightBlack} style={{ marginLeft: 8 }} />
              </Button>
            </Box>
          </Box>
        )
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param aheadIconMobile atributo do tipo string. Ícone ou imagem que fica sobre o conteúdo.
 * @param aheadIconWeb atributo do tipo string. Ícone ou imagem que fica sobre o conteúdo.
 * @param behindIconMobile atributo do tipo string. Ícone ou imagem que por baixo do conteúdo.
 * @param behindIconWeb atributo do tipo string. Ícone ou imagem que por baixo do conteúdo.
 * @param children atributo do tipo ReactNode.
 * @returns retorna um JSX.Element.
 */

export function BannerProducts({
  aheadIconMobile = PhoneBannerMobile,
  aheadIconWeb = PhoneBanner,
  behindIconMobile = LineBannerMobile,
  behindIconWeb = LineBanner,
  children,
  className,
  dataComponent = "BannerProducts",
  error = "",
  loading = false,
  imgLoading = "eager",
  alt = "",
  dataTestId,
}: IBannerProducts) {
  const inspectClassName = classNames(
    "BannerProducts-Institutional",
    className
  );
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton />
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
          <Box className="ds-svg-line">
            <Image
              src={behindIconWeb}
              loading={imgLoading}
              className="ds-line-banner"
            />
            <Image
              src={behindIconMobile}
              loading={imgLoading}
              className="ds-line-banner-mobile"
            />
          </Box>
          <Box className="ds-container">
            <Image
              src={aheadIconWeb}
              loading={imgLoading}
              className="ds-phone-banner"
              alt={alt}
            />
            <Image
              src={aheadIconMobile}
              loading={imgLoading}
              className="ds-phone-banner-mobile"
              alt={alt}
            />
            {children}
          </Box>
        </Box>
      );
    },
    [
      aheadIconMobile,
      aheadIconWeb,
      alt,
      behindIconMobile,
      behindIconWeb,
      children,
      dataComponent,
      dataTestId,
      imgLoading,
      inspectClassName,
    ]
  );

  return renderContent(error, loading);
}
