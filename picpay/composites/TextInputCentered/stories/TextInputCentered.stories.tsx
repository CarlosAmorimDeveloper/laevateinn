import React from "react";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Minus, Plus } from "@laevateinn/temple/picpay";
import { TextInputCentered } from "../";
import { TextInputCenteredProps } from "../../../../types/TextInputCentered";

export default {
  title: "Layout/PicPay/TextInputCentered",
  component: TextInputCentered,
  args: {
    loading: false,
    error: false,
    value: "R$ 50,00",
    descriptionError: "Opa! Digite um valor maior ou igual à R$ 10,00",
    leftIcon: <Minus.Web fill="#333333" height={29} width={12} />,
    onClickLeftIcon: () => alert("Click Left"),
    rightIcon: <Plus.Web fill="#238662" height={29} width={17} />,
    onClickRightIcon: () => alert("Click Right"),
  },
  argTypes: {
    onBlur: { table: { type: { summary: "() => void" } } },
    onFocus: { table: { type: { summary: "() => void" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextInputCentered</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<TextInputCenteredProps>;

const Template: ComponentStory<typeof TextInputCentered> = (args) => (
  <TextInputCentered {...args} />
);

export const Default = Template.bind({});
