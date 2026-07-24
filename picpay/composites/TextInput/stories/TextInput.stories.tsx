import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { MaskType } from "../../../../types/maskType";
import { ITextInput, TextInput } from "../TextInput";

export default {
  title: "Layout/PicPay/TextInput",
  component: TextInput,
  args: {
    loading: false,
    error: false,
    showFooter: false,
    subLabel: "",
    descriptionError: "Opa! Digite seu e-mail corretamente, use o @.",
    placeholder: "Digite seu email",
    onClickIcon: () => alert("Click"),
    onBlur: () => {},
    onFocus: () => {},
  },
  argTypes: {
    loading: { type: "boolean" },
    error: { type: "boolean" },
    onBlur: { table: { type: { summary: "() => void" } } },
    onFocus: { table: { type: { summary: "() => void" } } },
    placeholder: { table: { type: { summary: "string" } } },
    className: { control: { type: null } },
    icon: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextInput</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITextInput>;

const Template: ComponentStory<typeof TextInput> = (args) => (
  <TextInput {...args} />
);

export const Default = Template.bind({});
Default.args = {};

export const INTEGER = Template.bind({});
INTEGER.args = {
  inputMaskProps: {
    mask: MaskType.INTEGER,
  },
};

export const BRL_CNPJ = Template.bind({});
BRL_CNPJ.args = {
  inputMaskProps: {
    mask: MaskType.BRL_CNPJ,
  },
};

export const BRL_CPF = Template.bind({});
BRL_CPF.args = {
  inputMaskProps: {
    mask: MaskType.BRL_CPF,
  },
};

export const BRL_CPF_CNPJ = Template.bind({});
BRL_CPF_CNPJ.args = {
  inputMaskProps: {
    mask: MaskType.BRL_CPF_CNPJ,
  },
};

export const BRL_CURRENCY = Template.bind({});
BRL_CURRENCY.args = {
  inputMaskProps: {
    mask: MaskType.BRL_CURRENCY,
  },
};

export const BRL_PHONE = Template.bind({});
BRL_PHONE.args = {
  inputMaskProps: {
    mask: MaskType.BRL_PHONE,
  },
};

export const CREDIT_CARD = Template.bind({});
CREDIT_CARD.args = {
  inputMaskProps: {
    mask: MaskType.CREDIT_CARD,
  },
};

export const DATE_TIME = Template.bind({});
DATE_TIME.args = {
  inputMaskProps: {
    mask: MaskType.DATE_TIME,
  },
};

export const USD_CURRENCY = Template.bind({});
USD_CURRENCY.args = {
  inputMaskProps: {
    mask: MaskType.USD_CURRENCY,
  },
};

export const ZIP_CODE = Template.bind({});
ZIP_CODE.args = {
  inputMaskProps: {
    mask: MaskType.ZIP_CODE,
  },
};
