import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ITextBalance, TextBalance } from "../TextBalance";

export default {
  title: "Layout/PicPay/TextBalance",
  component: TextBalance,
  args: {
    loading: false,
    sensitiveInfo: false,
    title: "Investimentos em dólar",
    value: "2,332.79",
    whiteText: false,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextBalance</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITextBalance>;

const Template: ComponentStory<typeof TextBalance> = (args) => (
  <TextBalance {...args} />
);

export const Default = Template.bind({});
