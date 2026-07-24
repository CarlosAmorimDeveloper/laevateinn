import classNames from "classnames";
import { useCallback, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import {
  BancoOriginalLogo,
  BancoOriginalLogoBlack,
  Logo,
  LogoGrey,
  LogoHolding,
  LogoHoldingBlack,
  PicpayLogo,
  PicpayLogoBlack,
} from "../../Icons";
import "./styles.less";
import { IBannerCompanies } from "./types";
export * from "./types";

/**
 * BannerCompanies
 * @example
 *   <BannerCompanies
      loading={false}
      title="Estamos juntos com os maiores!"
      description="Fazemos parte da J&F Participações S/A – maior grupo privado não financeiro do país e detentor de empresas como PicPay, Banco Original e JBS."
      buttonName="Sobre a Liga"
      buttonIcon={ArrowRightBlack}
      href="https://www.google.com.br/"
      onClick={() => alert("click")}
      topLeftIcon={LogoHolding}
      topLeftIconSelected={LogoHoldingBlack}
      topRightIcon={BancoOriginalLogo}
      topRightIconSelected={BancoOriginalLogoBlack}
      bottomLeftIcon={PicpayLogo}
      bottomLeftIconSelected={PicpayLogoBlack}
      bottomRightIcon={LogoGrey}
      bottomRightIconSelected={Logo}
     />
 * @param bottomLeftIcon atributo do tipo string.
 * @param bottomLeftIconSelected atributo do tipo string.
 * @param bottomRightIcon atributo do tipo string.
 * @param bottomRightIconSelected atributo do tipo string.
 * @param buttonIcon atributo do tipo string.
 * @param buttonName atributo do tipo string.
 * @param description atributo do tipo string.
 * @param href atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param onClick atributo do tipo function.
 * @param title atributo do tipo string.
 * @param topLeftIcon atributo do tipo string.
 * @param topLeftIconSelected atributo do tipo string.
 * @param topRightIcon atributo do tipo string.
 * @param topRightIconSelected atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function BannerCompanies({
  bottomLeftIcon = PicpayLogo,
  bottomLeftIconSelected = PicpayLogoBlack,
  bottomRightIcon = LogoGrey,
  bottomRightIconSelected = Logo,
  children,
  className,
  dataComponent = "BannerCompanies",
  description = "Fazemos parte da J&F Participações S/A – maior grupo privado não financeiro do país e detentor de empresas como PicPay, Banco Original e JBS.",
  loading = false,
  title = "Estamos juntos com os maiores!",
  topLeftIcon = LogoHolding,
  topLeftIconSelected = LogoHoldingBlack,
  topRightIcon = BancoOriginalLogo,
  topRightIconSelected = BancoOriginalLogoBlack,
  topLeftChildren,
  topRightChildren,
  bottomRightChildren,
  bottomLeftChildren,
  dataTestId,
}: IBannerCompanies) {
  const inspectClassName = classNames(
    "BannerCompanies-Institutional",
    { loading },
    className
  );

  const [topLeftLogoSelected, setTopLeftLogoSelected] = useState(false);
  const [topRightLogoSelected, setTopRightLogoSelected] = useState(false);
  const [bottomLeftLogoSelected, setBottomLeftLogoSelected] = useState(false);
  const [bottomRightLogoSelected, setBottomRightLogoSelected] = useState(false);

  const renderTopLeftLogo = useCallback(() => {
    return (
      <Box
        className="ds-banner-companies-logo-wrapper"
        onMouseOver={() => setTopLeftLogoSelected(true)}
        onMouseOut={() => setTopLeftLogoSelected(false)}
      >
        {topLeftChildren ? (
          topLeftChildren
        ) : (
          <Image
            src={topLeftLogoSelected ? topLeftIconSelected : topLeftIcon}
            className="ds-banner-companies-logo-image "
          />
        )}
      </Box>
    );
  }, [topLeftChildren, topLeftIcon, topLeftIconSelected, topLeftLogoSelected]);

  const renderBottomLeftLogo = useCallback(() => {
    return (
      <Box
        className="ds-banner-companies-logo-wrapper topBorder"
        onMouseOver={() => setBottomLeftLogoSelected(true)}
        onMouseOut={() => setBottomLeftLogoSelected(false)}
      >
        {bottomLeftChildren ? (
          bottomLeftChildren
        ) : (
          <Image
            src={
              bottomLeftLogoSelected ? bottomLeftIconSelected : bottomLeftIcon
            }
            className="ds-banner-companies-logo-image "
          />
        )}
      </Box>
    );
  }, [
    bottomLeftIcon,
    bottomLeftIconSelected,
    bottomLeftLogoSelected,
    bottomLeftChildren,
  ]);

  const renderTopRightLogo = useCallback(() => {
    return (
      <Box
        className="ds-banner-companies-logo-wrapper leftBorder"
        onMouseOver={() => setTopRightLogoSelected(true)}
        onMouseOut={() => setTopRightLogoSelected(false)}
      >
        {topRightChildren ? (
          topRightChildren
        ) : (
          <Image
            src={topRightLogoSelected ? topRightIconSelected : topRightIcon}
            className="ds-banner-companies-logo-image "
          />
        )}
      </Box>
    );
  }, [
    topRightChildren,
    topRightIcon,
    topRightIconSelected,
    topRightLogoSelected,
  ]);

  const renderBottomRightLogo = useCallback(() => {
    return (
      <Box
        className="ds-banner-companies-logo-wrapper bordered"
        onMouseOver={() => setBottomRightLogoSelected(true)}
        onMouseOut={() => setBottomRightLogoSelected(false)}
      >
        {bottomRightChildren ? (
          bottomRightChildren
        ) : (
          <Image
            src={
              bottomRightLogoSelected
                ? bottomRightIconSelected
                : bottomRightIcon
            }
            className="ds-banner-companies-logo-image "
          />
        )}
      </Box>
    );
  }, [
    bottomRightChildren,
    bottomRightIcon,
    bottomRightIconSelected,
    bottomRightLogoSelected,
  ]);

  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-banner-companies-skeleton" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-banner-render-logos-wrapper">
            <Box>
              {renderTopLeftLogo()}
              {renderBottomLeftLogo()}
            </Box>

            <Box>
              {renderTopRightLogo()}
              {renderBottomRightLogo()}
            </Box>
          </Box>

          <Box className="ds-banner-companies-downside">
            {Boolean(title) && (
              <h2 className="ds-banner-companies-title">{title}</h2>
            )}
            {Boolean(description) && (
              <Text className="ds-banner-companies-description">
                {description}
              </Text>
            )}
            {children}
          </Box>
        </Box>
      );
    },
    [
      children,
      dataComponent,
      dataTestId,
      description,
      inspectClassName,
      renderBottomLeftLogo,
      renderBottomRightLogo,
      renderTopLeftLogo,
      renderTopRightLogo,
      title,
    ]
  );

  return renderContent(loading);
}
