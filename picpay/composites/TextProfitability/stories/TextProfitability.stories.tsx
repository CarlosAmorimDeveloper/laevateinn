import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ITextProfitability, TextProfitability } from "../TextProfitability";

export default {
  title: "Layout/PicPay/TextProfitability",
  component: TextProfitability,
  args: {
    loading: false,
    sensitiveInfo: false,
    title: "Investimentos em dólar",
    currency: "R$",
    value: "-2,332.79",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextProfitability</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITextProfitability>;

const Template: ComponentStory<typeof TextProfitability> = (args) => (
  <TextProfitability {...args} />
);

export const Default = Template.bind({});
