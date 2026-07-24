import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IProductNegotiation, ProductNegotiation } from "../ProductNegotiation";

export default {
  title: "Layout/PicPay/ProductNegotiation",
  component: ProductNegotiation,
  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  args: {
    loading: false,
    leftButtonLabel: "Vender",
    rightButtonLabel: "Comprar",
    leftButtonClick: () => {},
    rightButtonClick: () => {},
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ProductNegotiation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IProductNegotiation>;

const Template: ComponentStory<typeof ProductNegotiation> = (args) => (
  <ProductNegotiation {...args} />
);

export const Default = Template.bind({});
