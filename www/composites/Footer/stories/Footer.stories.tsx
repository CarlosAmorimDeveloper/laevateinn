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
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Box } from "../../../../src/components/primitives/Box";
import { Image } from "../../../../src/components/primitives/Image";
import { Text } from "../../../../src/components/primitives/Text";
import { LogoGreen } from "../../../Icons";
import { Footer, IFooter } from "../Footer";
import "../styles.less";

export default {
  title: "Layout/Institucional/Footer",
  component: Footer,
  args: {
    loading: false,
    error: "",
    titleAbout: "A Liga",
    childrenAbout: (
      <>
        <Text>Sobre</Text>
        <Text>Investimentos</Text>
        <Text>Tarifas e Custos</Text>
        <Text>Simulador</Text>
        <Text>Imprensa</Text>
        <Text>Canal de denúncias</Text>
      </>
    ),
    titleDocuments: "Documentos importantes",
    childrenDocuments: (
      <>
        <Text>Termos e Condições</Text>
        <Text>Políticas de Privacidade</Text>
        <Text>Transparência</Text>
        <Text>Código de Conduta</Text>
        <Text>Termos de RPA</Text>
        <Text>Canal de Ética</Text>
      </>
    ),
    titleHelp: "Ajuda",
    childrenHelp: (
      <>
        <Text></Text>
        <br />
        <Text>Ouvidoria</Text>
        <Text>0800 591 2784</Text>
        <br />
        <Text>
          Perguntas frequentes
          <br />
          Whatsapp
        </Text>
      </>
    ),
    iconLogo: LogoGreen,
    iconsSocialNetworks: (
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
    ),
    titleFooter: `A Liga Invest Distribuidora de Títulos e Valores Mobiliários LTDA.
    CNPJ/ME n. 07.138.049/0001-54, é uma instituição financeira
    autorizada a funcionar pelo Banco Central do Brasil (“Liga Invest”).
    Antes de aplicar seus recursos, é recomendado que você realize a
    leitura atenta do termo de ciência de risco, prospectos e
    regulamento inerentes aos ativos financeiros em que decidiu
    investir. Para investir na Liga Invest, é necessário que você tenha
    conhecimento das normas e procedimentos da B3, definidos em seus
    Estatutos Sociais, Regulamentos, Manuais, Ofícios Circulares, Código
    de Ética e demais normas editadas por tal instituição, bem como das
    especificações das operações e dos contratos negociados e no sistema
    de negociações e de registro da B3. Além disso, você deve ter
    conhecimento das normas pertinentes, inclusive da Instrução CVM n.
    35/2021, das alterações posteriores e das Regras e Parâmetros de
    Atuação da Liga Invest. Os recursos são mantidos em conta de
    registro utilizada para arquivo de operações de cada cliente – esta
    conta não é e não se confunde com conta de pagamento ou conta
    corrente. A abertura de conta de registro está sujeita à análise e
    aprovação. Os ativos estão sob a influência do mercado financeiro e
    condições econômicas, por este motivo, podem existir riscos de (i)
    mercado; (ii) crédito; (iii) liquidez; (iv) risco legal; e (v) risco
    operacional. RENTABILIDADE PASSADA NÃO REPRESENTA GARANTIA DE
    RENTABILIDADE FUTURA. A RENTABILIDADE DIVULGADA NÃO É LÍQUIDA DE
    IMPOSTOS. Importante! Não fornecemos opiniões jurídicas ou
    tributárias e nos eximimos de responsabilidade por danos sofridos,
    por força de falha de serviços disponibilizados por terceiros. Ainda
    assim, destacamos que toda comunicação por meio de rede mundial de
    computadores está sujeita a interrupções ou atrasos, podendo impedir
    ou prejudicar o envio de ordens ou a recepção de informações
    atualizadas.`,
    iconsFooter: (
      <Box className="ds-container-icons-footer">
        <Box className="ds-box-footer">
          <Image src={Cvm} height={40} width={60} className="ds-icon-cvm" />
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
    ),
  },
  argTypes: {
    childrenAbout: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    childrenDocuments: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    childrenHelp: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    iconsFooter: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    iconsSocialNetworks: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Footer</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFooter>;

const Template: ComponentStory<typeof Footer> = (args) => <Footer {...args} />;

export const Default = Template.bind({});
