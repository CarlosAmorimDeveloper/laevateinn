import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IOrderDetails, OrderDetails } from "../OrderDetails";

export default {
  title: "Layout/PicPay/OrderDetails",
  component: OrderDetails,
  args: {
    loading: false,
    tickerImage:
      "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    ticker: "NKE",
    title: "Nike",
    label: "Executado",
    error: "",
    type: "execute",
  },
  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    type: {
      control: { type: "radio" },
      options: ["execute", "canceled", "opened", "partial-executed"],
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>OrderDetails</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IOrderDetails>;

const Template: ComponentStory<typeof OrderDetails> = (args) => (
  <OrderDetails {...args} />
);

export const Default = Template.bind({});
