import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonFloat, IButtonFloat } from "../ButtonFloat";

export default {
  title: "Layout/PicPay/ButtonFloat",
  component: ButtonFloat,
  args: {
    children: "ButtonFloat",
    disabled: false,
  },
  argTypes: {
    disabled: {
      table: { type: { summary: "boolean" } },
    },
    children: {
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonFloat</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonFloat>;

const Template: ComponentStory<typeof ButtonFloat> = (args) => (
  <ButtonFloat {...args} />
);

export const Default = Template.bind({});
