import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { BannerCompanies, IBannerCompanies } from "../BannerCompanies";

export default {
  title: "Layout/Institucional/BannerCompanies",
  component: BannerCompanies,
  args: {
    loading: false,
    title: "Estamos juntos com os maiores!",

    description:
      "Fazemos parte da J&F Participações S/A – maior grupo privado não financeiro do país e detentor de empresas como PicPay, Banco Original e JBS.",
  },
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BannerCompanies</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  } as Meta<IBannerCompanies>,
};

const Template: ComponentStory<typeof BannerCompanies> = (args) => (
  <BannerCompanies {...args} />
);

export const Default = Template.bind({});
