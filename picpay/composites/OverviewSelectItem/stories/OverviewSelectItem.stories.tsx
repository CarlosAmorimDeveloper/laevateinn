import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IOverviewSelectItem, OverviewSelectItem } from "../OverviewSelectItem";

export default {
  title: "Layout/PicPay/OverviewSelectItem",
  component: OverviewSelectItem,
  args: {
    loading: false,
    selected: false,
    title: "Brazuca",
    type: "br",
    onClick: () => {},
  },
  argTypes: {
    type: {
      control: { type: "radio" },
      options: ["br", "us", "all"],
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>OverviewSelectItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IOverviewSelectItem>;

const Template: ComponentStory<typeof OverviewSelectItem> = (args) => (
  <OverviewSelectItem {...args} />
);

export const Default = Template.bind({});
