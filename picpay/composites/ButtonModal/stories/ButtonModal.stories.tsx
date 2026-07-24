import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonModal, IButtonModal } from "../ButtonModal";

export default {
  title: "Layout/PicPay/ButtonModal",
  component: ButtonModal,
  args: {
    title: "Tipo de ordem",
    label: "Limitada",
    loading: false,
    disabled: false,
    onClick: () => alert("clicou"),
  },
  argTypes: {
    disabled: {
      table: { type: { summary: "boolean" } },
    },
    onClick: {
      table: { type: { summary: "() => void" } },
      type: "function",
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonModal</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonModal>;

const Template: ComponentStory<typeof ButtonModal> = (args) => (
  <ButtonModal {...args} />
);

export const Default = Template.bind({});
