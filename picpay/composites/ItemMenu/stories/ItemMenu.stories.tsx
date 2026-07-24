import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IItemMenu, ItemMenu } from "../ItemMenu";

export default {
  title: "Layout/PicPay/ItemMenu",
  component: ItemMenu,
  args: {
    loading: false,
    selected: true,
    title: "Maiores altas",
    region: "br",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    dataTestId: { control: { type: null } },
    onClick: { control: { type: null } },
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ItemMenu</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IItemMenu>;

const Template: ComponentStory<typeof ItemMenu> = (args) => (
  <ItemMenu {...args} />
);

export const Default = Template.bind({});
