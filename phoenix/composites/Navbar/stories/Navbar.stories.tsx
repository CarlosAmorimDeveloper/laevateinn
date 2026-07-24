import { Logo } from "@laevateinn/temple/picpay";
import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Box } from "../../../../src/components/primitives/Box";
import { Image } from "../../../../src/components/primitives/Image";
import { NavbarItem } from "../../NavbarItem";
import { INavbar, Navbar } from "..";
import { NavbarState } from "../state";
import "../styles.less";

export default {
  title: "Layout/HomeBroker/Navbar",
  component: Navbar,
  args: {
    children: (
      <>
        <NavbarItem item={<Image src={Logo.Black} height={48} width={65} />} />
        <NavbarItem
          item="Bolsa Brazuca"
          itemContent={<Box>Conteudo da Bolsa Brazuca</Box>}
          hasIcon={true}
        />
        <NavbarItem
          item="Bolsa Gringa"
          itemContent={
            <Box style={{ marginLeft: 35 }}>Conteudo da Bolsa Gringa</Box>
          }
          hasIcon={true}
        />
        <NavbarItem
          item="Carteira"
          itemContent={
            <Box style={{ marginLeft: 35 }}>Conteudo da Carteira</Box>
          }
          hasIcon={true}
        />
        <NavbarItem
          item="Mais"
          itemContent={<Box style={{ marginLeft: 35 }}>Conteudo do Mais</Box>}
          hasIcon={true}
        />
      </>
    ),
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    dataComponent: { control: { type: null } },
  },

  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Navbar</Title>
          <Description>Exemplo do navbar implementado</Description>
          <Description>
            Abaixo são exemplos de props principais do componente, no JSDOC do
            componente tem todas as demais props utilizadas.
          </Description>
          <Description>
            É utilizado também o componente NavbarItem, clique em "Show code"
          </Description>
          <Description>
            Para mais informaçoes acessar a Lib:
            https://www.radix-ui.com/docs/primitives/components/navigation-menu
          </Description>
          <NavbarState />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<INavbar>;

const Template: ComponentStory<typeof Navbar> = (args) => <Navbar {...args} />;

export const Default = Template.bind({});
