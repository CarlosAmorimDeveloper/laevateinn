import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Button } from "../../../../dash/composites/Button";
import { Box } from "../../../../src/components/primitives/Box";
import { Image } from "../../../../src/components/primitives/Image";
import {
  ArrowRightBlack,
  LineBanner,
  LineBannerMobile,
  PhoneBanner,
  PhoneBannerMobile,
} from "../../../Icons";
import { Heading } from "../../Heading";
import { BannerProducts, IBannerProducts } from "../BannerProducts";

export default {
  title: "Layout/Institucional/BannerProducts",
  component: BannerProducts,
  args: {
    loading: false,
    error: "",
    aheadIconMobile: PhoneBannerMobile,
    aheadIconWeb: PhoneBanner,
    behindIconMobile: LineBannerMobile,
    behindIconWeb: LineBanner,
    children: (
      <Box style={{ alignSelf: "center", paddingRight: 112, zIndex: 99 }}>
        <Heading
          themeMode="dark"
          title="Os melhores produtos.
           Bora investir?"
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
    ),
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BannerProducts</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<IBannerProducts>,
};

const Template: ComponentStory<typeof BannerProducts> = (args) => (
  <BannerProducts {...args} />
);

export const Default = Template.bind({});
