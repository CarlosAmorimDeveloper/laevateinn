import { FileSearch } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonPrimary, IButtonPrimary } from "../ButtonPrimary";

export default {
  title: "Layout/PicPay/ButtonPrimary",
  component: ButtonPrimary,
  args: {
    children: "ButtonPrimary",
    iconLeft: <FileSearch.Web fill="#f5f5f5" width={20} height={20} />,
    hasIconRight: true,
    disabled: false,
    href: "https://www.google.com.br",
  },
  argTypes: {
    theme: {
      control: "select",
      options: ["light", "dark"],
    },
    region: {
      control: "select",
      options: ["br", "us"],
    },
    disabled: { table: { type: { summary: "boolean" } } },
    children: { table: { type: { summary: "ReactNode" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonPrimary</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonPrimary>;

const Template: ComponentStory<typeof ButtonPrimary> = (args) => (
  <ButtonPrimary {...args} />
);

export const Default = Template.bind({});
