import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IProfitability, Profitability } from "../Profitability";

export default {
  title: "Layout/PicPay/Profitability",
  component: Profitability,
  args: {
    loading: false,
    sensitiveInfo: false,
    value: 70,
    percentageVariation: "0.03%",
    priceVariation: "-0.64",
    period: "Hoje",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Profitability</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IProfitability>;

const Template: ComponentStory<typeof Profitability> = (args) => (
  <Profitability {...args} />
);

export const Default = Template.bind({});
