import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { FooterTradeItem, IFooterTradeItem } from "../FooterTradeItem";

export default {
  title: "Layout/PicPay/FooterTradeItem",
  component: FooterTradeItem,
  args: {
    side: "buy",
    inative: false,
    loading: false,
    buttonText: "Comprar",
    error: "",
    inputSubtotal: "R$ 0,00",
    labelSubtotal: "Total aproximado",
  },
  argTypes: {
    side: {
      control: { type: "radio" },
      options: ["buy", "sell"],
    },
    inative: {
      control: { type: "boolean" },
    },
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
          <Title>FooterTradeItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFooterTradeItem>;

const Template: ComponentStory<typeof FooterTradeItem> = (args) => (
  <FooterTradeItem {...args} />
);

export const Default = Template.bind({});
