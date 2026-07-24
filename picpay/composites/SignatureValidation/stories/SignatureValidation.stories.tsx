import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import {
  ISignatureValidation,
  SignatureValidation,
} from "../SignatureValidation";

export default {
  title: "Layout/PicPay/SignatureValidation",
  component: SignatureValidation,
  args: {
    loading: false,
    status: "approved",
    title: "No mínimo 8 caracteres",
    error: "",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    status: {
      control: { type: "radio" },
      options: ["approved", "rejected", "default"],
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>SignatureValidation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ISignatureValidation>;

const Template: ComponentStory<typeof SignatureValidation> = (args) => (
  <SignatureValidation {...args} />
);

export const Default = Template.bind({});
