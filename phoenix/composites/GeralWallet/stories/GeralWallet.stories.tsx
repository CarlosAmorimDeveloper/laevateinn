import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { GeralWallet, IGeralWallet } from "..";

export default {
  title: "Layout/HomeBroker/GeralWallet",
  component: GeralWallet,
  args: {
    loading: false,
    labelAccountBalance: "Saldo em conta",
    labelInvestment: "Investido",
    labelWallet: "Carteira Brazuca",
    percentage: "70%",
    valueAccountBalance: "R$ 5.084,00",
    valueInvestment: "R$ 10.000,74",
    valueWallet: "R$ 15.084,74",
    colorBar: "#5cff6c",
    exchangeDollarValue: "",
    exchangeRealValue: "",
    exchangeIcon: <></>,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ContactCard</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IGeralWallet>;

const Template: ComponentStory<typeof GeralWallet> = (args) => (
  <GeralWallet {...args} />
);

export const Default = Template.bind({});
