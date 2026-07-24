import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IInputText, InputText } from "../InputText";

export default {
  title: "Layout/PicPay/InputText",
  component: InputText,
  args: {
    placeholder: "Digite seu email",
    value: "jdhsjdhdhsdj",
  },
  argTypes: {
    value: {
      table: {
        type: { summary: "string | number | readonly string[] | undefined" },
      },
    },
    placeholder: { table: { type: { summary: "string" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InputText</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IInputText>;

const Template: ComponentStory<typeof InputText> = (args) => (
  <InputText {...args} />
);

export const Default = Template.bind({});
