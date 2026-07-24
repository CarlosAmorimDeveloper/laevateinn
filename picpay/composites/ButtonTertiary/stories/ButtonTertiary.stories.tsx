import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonTertiary, IButtonTertiary } from "../ButtonTertiary";

export default {
  title: "Layout/PicPay/ButtonTertiary",
  component: ButtonTertiary,
  args: {
    children: "ButtonTertiary",
    iconLeft: true,
    hasIconRight: true,
    disabled: false,
    href: "https://www.google.com.br",
  },
  argTypes: {
    disabled: { table: { type: { summary: "boolean" } } },
    children: { table: { type: { summary: "ReactNode" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonTertiary</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonTertiary>;

const Template: ComponentStory<typeof ButtonTertiary> = (args) => (
  <ButtonTertiary {...args} />
);

export const Default = Template.bind({});
