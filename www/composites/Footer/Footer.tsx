import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IFooter } from "./types";
export * from "./types";

/**
 * Footer
 * @example
 *   <Footer
      childrenAbout= {
      <>
        <Text className="ds-description">Sobre</Text>
        <Text className="ds-description">Investimentos</Text>
        <Text className="ds-description">Tarifas e Custos</Text>
        <Text className="ds-description">Simulador</Text>
        <Text className="ds-description">Imprensa</Text>
        <Text className="ds-description">Canal de denúncias</Text>
      </>
    }
      childrenDocuments= {
      <>
        <Text className="ds-description">Termos e Condições</Text>
        <Text className="ds-description">Políticas de Privacidade</Text>
        <Text className="ds-description">Transparência</Text>
        <Text className="ds-description">Código de Conduta</Text>
        <Text className="ds-description">Termos de RPA</Text>
        <Text className="ds-description">Canal de Ética</Text>
      </>
    }
    childrenHelp= {
      <>
        <Text className="ds-description">
          Segunda a sexta-feira
          <br />
          9h às 18h (Brasília)
          <br />
          exceto feriados
        </Text>
        <br />
        <Text className="ds-description">Ouvidoria</Text>
        <Text className="ds-description">0800 591 2784</Text>
        <br />
        <Text className="ds-description">
          Perguntas frequentes
          <br />
          Whatsapp
        </Text>
      </>
    }
    childrenInvest= {
      <>
        <Text className="ds-description">Noticias</Text>
        <Text className="ds-description">Blog</Text>
        <Text className="ds-description">Videos</Text>
        <Text className="ds-description">Podcasts</Text>
        <Text className="ds-description">Glossário</Text>
        <Text className="ds-description">Ebooks</Text>
        <Text className="ds-description">Relatórios e Indicadores</Text>
        <Text className="ds-description">Agenda</Text>
      </>
    }
      iconLogo= {LogoGreen}
      iconsFooter= {
      <Box className="ds-container-icons-footer">
        <Box className="ds-box-footer">
          <Image src={CvmGrey} className="ds-icon-cvm-grey" />
          <Image src={BacenGrey} className="ds-icon-bacen-grey" />
          <Image src={B3Grey} className="ds-icon-b3-grey" />
          <Image src={BsmGrey} className="ds-icon-bsm-grey" />
        </Box>
        <Box className="ds-box-footer-anbima">
          <Image src={AnbimaAdmFiduciaria} className="ds-icons-anbima" />
          <Image src={AnbimaGestaoDeRecursos} className="ds-icons-anbima" />
          <Image
            src={AnbimaDistribuicaoRecursos}
            className="ds-icons-anbima-distribuicao"
          />
        </Box>
      </Box>
    }
      iconsSocialNetworks= {
      <Box>
       <Facebook.Web
          width={20}
          height={20}
          fill="#000"
          className="ds-icons-networks"
        />
        <Instagram.Web
          width={20}
          height={20}
          fill="#000"
          className="ds-icons-networks"
        />
        <Linkedin.Web
          width={20}
          height={20}
          fill="#000"
          className="ds-icons-networks"
        />
        <Twitter.Web
          width={20}
          height={20}
          fill="#000"
          className="ds-icons-networks"
        />
        <Youtube.Web
          width={20}
          height={20}
          fill="#000"
          className="ds-icons-networks"
        />
      </Box>
    }
      titleAbout= "A Liga"
      titleDocuments= "Documentos importantes"
      titleFooter= "A Liga Invest Distribuidora de Títulos e Valores Mobiliários LTDA.,
    CNPJ/ME n. 07.138.049/0001-54... TEXTO RODAPÉ"
      titleHelp= "Ajuda"
      loading= {false}
      error= ""
      hrefApple= ""
      hrefGoogle= ""
    />
 * @param childrenAbout atributo do tipo ReactNode.
 * @param childrenDocuments atributo do tipo ReactNode.
 * @param childrenHelp atributo do tipo ReactNode.
 * @param childrenInvest atributo do tipo ReactNode.
 * @param iconLogo atributo do tipo string.
 * @param iconsFooter atributo do tipo ReactNode.
 * @param iconsSocialNetworks atributo do tipo ReactNode.
 * @param titleAbout atributo do tipo string.
 * @param titleDocuments atributo do tipo string.
 * @param titleFooter atributo do tipo string.
 * @param titleHelp atributo do tipo string.
 * @param titleInvest atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string
 * @returns retorna um JSX.Element.
 */

export function Footer({
  childrenAbout,
  childrenDocuments,
  childrenHelp,
  childrenInvest,
  className,
  dataComponent = "Footer",
  iconLogo,
  iconsFooter,
  iconsSocialNetworks,
  titleAbout,
  titleDocuments,
  titleFooter,
  titleHelp,
  titleInvest,
  error = "",
  loading = false,
  dataTestId,
}: IFooter) {
  const inspectClassName = classNames(
    "Footer-Institutional",
    { loading },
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
        <>
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Box className="ds-container">
              {titleAbout && childrenAbout && (
                <Box className="ds-box">
                  <Text className="ds-title">{titleAbout}</Text>
                  <Box className="ds-description">{childrenAbout}</Box>
                </Box>
              )}
              {titleInvest && childrenInvest && (
                <Box className="ds-box">
                  <Text className="ds-title">{titleInvest}</Text>
                  <Box className="ds-description">{childrenInvest}</Box>
                </Box>
              )}
              {titleDocuments && childrenDocuments && (
                <Box className="ds-box">
                  <Text className="ds-title">{titleDocuments}</Text>
                  <Box className="ds-description">{childrenDocuments}</Box>
                </Box>
              )}
              {titleHelp && childrenHelp && (
                <Box className="ds-box">
                  <Text className="ds-title">{titleHelp}</Text>
                  <Box className="ds-description">{childrenHelp}</Box>
                </Box>
              )}
            </Box>
            {iconsSocialNetworks && (
              <Box className="ds-container-logo">
                <Image src={iconLogo} className="ds-icon-logo" />
                {iconsSocialNetworks && <>{iconsSocialNetworks}</>}
              </Box>
            )}
            {titleFooter && (
              <Box className="ds-title-footer">{titleFooter}</Box>
            )}
            {iconsFooter && <>{iconsFooter}</>}
          </Box>
        </>
      );
    },
    [
      inspectClassName,
      dataComponent,
      dataTestId,
      titleAbout,
      childrenAbout,
      titleInvest,
      childrenInvest,
      titleDocuments,
      childrenDocuments,
      titleHelp,
      childrenHelp,
      iconsSocialNetworks,
      iconLogo,
      titleFooter,
      iconsFooter,
    ]
  );

  return renderContent(error, loading);
}
