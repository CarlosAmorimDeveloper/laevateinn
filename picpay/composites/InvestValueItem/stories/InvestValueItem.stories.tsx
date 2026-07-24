import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IInvestValueItem, InvestValueItem } from "../InvestValueItem";

export default {
  title: "Layout/PicPay/InvestValueItem",
  component: InvestValueItem,
  args: {
    title: "R$ 10",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InvestValueItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IInvestValueItem>;

const Template: ComponentStory<typeof InvestValueItem> = (args) => (
  <InvestValueItem {...args} />
);

export const Default = Template.bind({});
