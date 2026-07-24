import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonSuitability, IButtonSuitability } from "../ButtonSuitability";

export default {
  title: "Layout/PicPay/ButtonSuitability",
  component: ButtonSuitability,
  args: {
    loading: false,
    title: "Arrojado",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonSuitability</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonSuitability>;

const Template: ComponentStory<typeof ButtonSuitability> = (args) => (
  <ButtonSuitability {...args} />
);

export const Default = Template.bind({});
