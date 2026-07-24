import { DangerOutline } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonDanger, IButtonDanger } from "../ButtonDanger";

export default {
  title: "Layout/PicPay/ButtonDanger",
  component: ButtonDanger,
  args: {
    children: "ButtonDanger",
    iconLeft: <DangerOutline.Web fill="#fff" height={20} width={20} />,
    hasIconRight: true,
    disabled: false,
  },
  argTypes: {
    children: {
      table: { type: { summary: "ReactNode" } },
    },
    disabled: {
      table: { type: { summary: "boolean" } },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    iconLeft: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonDanger</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonDanger>;

const Template: ComponentStory<typeof ButtonDanger> = (args) => (
  <ButtonDanger {...args} />
);

export const Default = Template.bind({});
