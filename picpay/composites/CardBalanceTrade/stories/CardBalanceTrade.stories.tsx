import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { CardBalanceTrade, ICardBalanceTrade } from "../CardBalanceTrade";

export default {
  title: "Layout/PicPay/CardBalanceTrade",
  component: CardBalanceTrade,
  args: {
    loading: false,
    error: "",
    label: "Saldo em real",
    value: "R$ 22.332,79",
  },
  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>CardBalanceTrade</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ICardBalanceTrade>;

const Template: ComponentStory<typeof CardBalanceTrade> = (args) => (
  <CardBalanceTrade {...args} />
);

export const Default = Template.bind({});
