import { HomeBottom } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonBottom, IButtonBottom } from "../ButtonBottom";

export default {
  title: "Layout/PicPay/ButtonBottom",
  component: ButtonBottom,
  args: {
    loading: false,
    label: "Home",
    icon: <HomeBottom.Web height={20} width={20} />,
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
          <Title>ButtonBottom</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonBottom>;

const Template: ComponentStory<typeof ButtonBottom> = (args) => (
  <ButtonBottom {...args} />
);

export const Default = Template.bind({});
