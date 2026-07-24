import { Wallet } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ActiveDetails, IActiveDetails } from "../ActiveDetails";

export default {
  title: "Layout/PicPay/ActiveDetails",
  component: ActiveDetails,
  args: {
    error: false,
    loading: false,
    iconWallet: <Wallet.Web height={16} width={16} />,
    ticker: "jbss3",
    description: "está na sua carteira",
    ammount: "200.000",
    ammountLabel: "Quantidade",
    priceAverage: "R$ 35,98",
    priceAverageDescription: "Preço médio",
    totalValue: "R$ 71.600,13",
    totalValueDescription: "Total investido",
    profitability: "+4,12",
    profitabilityLabel: "Rentabilidade",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    loading: {
      control: { type: "boolean" },
    },
    error: {
      control: { type: "boolean" },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActiveDetails</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveDetails>;

const Template: ComponentStory<typeof ActiveDetails> = (args) => (
  <ActiveDetails {...args} />
);

export const Default = Template.bind({});
