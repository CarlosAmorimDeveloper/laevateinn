import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Text } from "../../../../src/components/primitives/Text";
import { MaskType } from "../../../../types/maskType";
import { ITextInput, TextInput } from "../TextInput";

export default {
  title: "Layout/Dash/TextInput",
  component: TextInput,
  args: {
    loading: false,
    error: false,
    hasIcon: true,
    tooltipContent: (
      <Text>"Opa! Digite seu e-mail corretamente, use o @."</Text>
    ),
    placeholder: "Digite aqui...",
    onClickIcon: () => alert("Click"),
    onBlur: () => {},
    onFocus: () => {},
    tooltipDirection: "right",
  },
  argTypes: {
    loading: { type: "boolean" },
    error: { type: "boolean" },
    tooltipDirection: {
      control: { type: "radio" },
      options: ["top", "right", "bottom", "left"],
    },
    tooltipContent: {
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
Default.args = {
  subLabel: "Email",
};

export const INTEGER = Template.bind({});
INTEGER.args = {
  subLabel: "INTEGER",
  inputMaskProps: {
    mask: MaskType.INTEGER,
    placeholder: "Digite aqui...",
  },
};

export const BRL_CNPJ = Template.bind({});
BRL_CNPJ.args = {
  subLabel: "BRL CNPJ",
  inputMaskProps: {
    mask: MaskType.BRL_CNPJ,
    placeholder: "Digite aqui...",
  },
};

export const BRL_CPF = Template.bind({});
BRL_CPF.args = {
  subLabel: "BRL CPF",
  inputMaskProps: {
    mask: MaskType.BRL_CPF,
    placeholder: "Digite aqui...",
  },
};

export const BRL_CPF_CNPJ = Template.bind({});
BRL_CPF_CNPJ.args = {
  subLabel: "BRL CPF CNPJ",
  inputMaskProps: {
    mask: MaskType.BRL_CPF_CNPJ,
    placeholder: "Digite aqui...",
  },
};

export const BRL_CURRENCY = Template.bind({});
BRL_CURRENCY.args = {
  subLabel: "BRL CURRENCY",
  inputMaskProps: {
    mask: MaskType.BRL_CURRENCY,
    placeholder: "Digite aqui...",
  },
};

export const BRL_PHONE = Template.bind({});
BRL_PHONE.args = {
  subLabel: "BRL PHONE",
  inputMaskProps: {
    mask: MaskType.BRL_PHONE,
    placeholder: "Digite aqui...",
  },
};

export const CREDIT_CARD = Template.bind({});
CREDIT_CARD.args = {
  subLabel: "CREDIT CARD",
  inputMaskProps: {
    mask: MaskType.CREDIT_CARD,
    placeholder: "Digite aqui...",
  },
};

export const DATE_TIME = Template.bind({});
DATE_TIME.args = {
  subLabel: "DATE TIME",
  inputMaskProps: {
    mask: MaskType.DATE_TIME,
    placeholder: "Digite aqui...",
  },
};

export const USD_CURRENCY = Template.bind({});
USD_CURRENCY.args = {
  subLabel: "USD CURRENCY",
  inputMaskProps: {
    mask: MaskType.USD_CURRENCY,
    placeholder: "Digite aqui...",
  },
};

export const ZIP_CODE = Template.bind({});
ZIP_CODE.args = {
  subLabel: "ZIP CODE",
  inputMaskProps: {
    mask: MaskType.ZIP_CODE,
    placeholder: "Digite aqui...",
  },
};
