import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IInputVerify, InputVerify } from "../InputVerify";

export default {
  title: "Layout/PicPay/InputVerify",
  component: InputVerify,
  args: {
    loading: false,
    success: false,
    error: false,
    descriptionError:
      "Opa! Digite uma assinatura com todos os requisitos para continuar",
    placeholder: "Assinatura eletrônica",
  },
  argTypes: {
    loading: { type: "boolean" },
    success: { type: "boolean" },
    error: { type: "boolean" },
    placeholder: { table: { type: { summary: "string" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InputVerify</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IInputVerify>;

const Template: ComponentStory<typeof InputVerify> = (args) => (
  <InputVerify {...args} />
);

export const Default = Template.bind({});
