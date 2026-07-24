import { FlagSquareBr } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IOverviewCard, OverviewCard } from "../OverviewCard";

export default {
  title: "Layout/PicPay/OverviewCard",
  component: OverviewCard,

  args: {
    iconFlag: <FlagSquareBr.Web fill="#F5F5F5" width={22} height={16} />,
    title: "Total carteira Brazuca ",
    percentage: 80,
    amount: "R$ 15.084,74",
    investedAmountLabel: "Valor investido",
    investedAmount: "R$ 10.000,74",
    balanceLabel: "Saldo em conta",
    balance: "R$ 5.084,00",
    originValue: "U$ 1.00",
    convertedValue: "R$ 5,0991",
    sensitiveInfo: false,
    region: "us",
    loading: false,
  },
  argTypes: {
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>OverviewCard</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IOverviewCard>;

const Template: ComponentStory<typeof OverviewCard> = (args) => (
  <OverviewCard {...args} />
);

export const Default = Template.bind({});
