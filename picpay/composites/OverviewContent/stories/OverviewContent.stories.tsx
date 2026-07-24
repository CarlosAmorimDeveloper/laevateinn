import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IOverviewContent, OverviewContent } from "../OverviewContent";

export default {
  title: "Layout/PicPay/OverviewContent",
  component: OverviewContent,
  args: {
    title: "Total carteira Brazuca ",
    percentage: 80,
    amount: "R$ 15.084,74",
    investedAmountLabel: "Valor investido",
    investedAmount: "R$ 10.000,74",
    balanceLabel: "Saldo em conta",
    balance: "R$ 5.084,00",
    originValue: "U$ 1.00",
    convertedValue: "R$ 5,0991",
    onClickSensitiveInfo: () => {},
    sensitiveInfo: false,
    providerLabel: "Plataforma",
    region: "br",
    textColor: "black",
    loading: false,
  },
  argTypes: {
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
    textColor: {
      control: { type: "radio" },
      options: ["white", "black"],
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>OverviewContent</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IOverviewContent>;

const Template: ComponentStory<typeof OverviewContent> = (args) => (
  <OverviewContent {...args} />
);

export const Default = Template.bind({});
