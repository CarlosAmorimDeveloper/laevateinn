import {
  AnbimaAdmFiduciaria,
  AnbimaDistribuicaoRecursos,
  AnbimaGestaoDeRecursos,
  B3,
  Bacen,
  Bsm,
  Cvm,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Box } from "../../../../src/components/primitives/Box";
import { Image } from "../../../../src/components/primitives/Image";
import { Text } from "../../../../src/components/primitives/Text";
import { LogoGreen } from "../../../Icons";
import { Footer } from "../Footer";

describe("Footer", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Footer
          childrenAbout={
            <>
              <Text className="ds-description">Sobre</Text>
              <Text className="ds-description">Investimentos</Text>
              <Text className="ds-description">Tarifas e Custos</Text>
              <Text className="ds-description">Simulador</Text>
              <Text className="ds-description">Imprensa</Text>
              <Text className="ds-description">Canal de denúncias</Text>
            </>
          }
          childrenDocuments={
            <>
              <Text className="ds-description">Termos e Condições</Text>
              <Text className="ds-description">Políticas de Privacidade</Text>
              <Text className="ds-description">Transparência</Text>
              <Text className="ds-description">Código de Conduta</Text>
              <Text className="ds-description">Termos de RPA</Text>
              <Text className="ds-description">Canal de Ética</Text>
            </>
          }
          childrenHelp={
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
          childrenInvest={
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
          iconLogo={LogoGreen}
          iconsFooter={
            <Box className="ds-container-icons-footer">
              <Box className="ds-box-footer">
                <Image
                  src={Cvm}
                  height={40}
                  width={60}
                  className="ds-icon-cvm"
                />
                <Image
                  src={Bacen}
                  height={32}
                  width={142}
                  className="ds-icon-bacen"
                />
                <Image src={B3} height={41} width={90} className="ds-icon-b3" />
                <Image src={Bsm} height={40} width={82} />
              </Box>
              <Box className="ds-box-footer-anbima">
                <Image
                  src={AnbimaAdmFiduciaria}
                  width={80}
                  height={50}
                  className="ds-icons-anbima"
                />
                <Image
                  src={AnbimaGestaoDeRecursos}
                  width={80}
                  height={50}
                  className="ds-icons-anbima"
                />
                <Image
                  src={AnbimaDistribuicaoRecursos}
                  width={88}
                  height={50}
                  className="ds-icons-anbima-distribuicao"
                />
              </Box>
            </Box>
          }
          iconsSocialNetworks={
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
          titleAbout="A Liga"
          titleDocuments="Documentos importantes"
          titleFooter="A Liga Invest Distribuidora de Títulos e Valores Mobiliários LTDA.,CNPJ/ME n. 07.138.049/0001-54... TEXTO RODAPÉ"
          titleHelp="Ajuda"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<Footer loading dataTestId="footer-loading" />);
    expect(screen.getAllByTestId("footer-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(<Footer error="error" dataTestId="footer-error" />);
    expect(screen.getAllByTestId("footer-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<Footer dataTestId="footer-without-data" />);
    expect(screen.getAllByTestId("footer-without-data")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const childrenAboutMock = <Box>childrenAboutMock</Box>;

    const tree = renderer.create(
      <Footer
        childrenAbout={childrenAboutMock}
        childrenDocuments={childrenAboutMock}
        childrenHelp={childrenAboutMock}
        childrenInvest={childrenAboutMock}
        iconLogo={LogoGreen}
        iconsFooter={childrenAboutMock}
        iconsSocialNetworks={childrenAboutMock}
        titleAbout="A Liga"
        titleDocuments="Documentos importantes"
        titleFooter="A Liga Invest Distribuidora de Títulos e Valores Mobiliários LTDA.,CNPJ/ME n. 07.138.049/0001-54... TEXTO RODAPÉ"
        titleHelp="Ajuda"
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      childrenAbout: childrenAboutMock,
      childrenDocuments: childrenAboutMock,
      childrenHelp: childrenAboutMock,
      childrenInvest: childrenAboutMock,
      iconLogo: LogoGreen,
      iconsFooter: childrenAboutMock,
      iconsSocialNetworks: childrenAboutMock,
      titleAbout: "A Liga",
      titleDocuments: "Documentos importantes",
      titleFooter:
        "A Liga Invest Distribuidora de Títulos e Valores Mobiliários LTDA.,CNPJ/ME n. 07.138.049/0001-54... TEXTO RODAPÉ",
      titleHelp: "Ajuda",
      error: "",
      loading: false,
    });
  });
});
