import { Books } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";

import { ButtonSecondary, IButtonSecondary } from "../ButtonSecondary";

export default {
  title: "Layout/PicPay/ButtonSecondary",
  component: ButtonSecondary,
  args: {
    children: "ButtonSecondary",
    iconLeft: <Books.Web height={20} width={20} />,
    hasIconRight: true,
    disabled: false,
    href: "https://www.google.com.br",
  },
  argTypes: {
    children: { table: { type: { summary: "ReactNode" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    disabled: { table: { type: { summary: "boolean" } } },
    iconLeft: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonSecondary</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonSecondary>;

const Template: ComponentStory<typeof ButtonSecondary> = (args) => (
  <ButtonSecondary {...args} />
);

export const Default = Template.bind({});
