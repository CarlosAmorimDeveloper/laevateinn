import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { Button, IButton } from "../Button";

export default {
  title: "Layout/PicPay/Button",
  component: Button,
  args: {
    children: "Button",
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Button</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButton>;

const Template: ComponentStory<typeof Button> = (args) => <Button {...args} />;

export const Default = Template.bind({});
