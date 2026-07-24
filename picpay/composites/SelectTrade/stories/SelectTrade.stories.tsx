import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ISelectTrade, SelectTrade } from "../SelectTrade";
import { SelectTradeState } from "../state";

export default {
  title: "Layout/PicPay/SelectTrade",
  component: SelectTrade,
  args: {
    valueCheck: false,
    loading: false,
    title: "Limitada",
    description:
      "Para comprar esse ativo por um preço acima do atual, defina o valor desejado e a ordem será executada caso o seu valor seja atingido.",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    valueCheck: {
      control: { type: "boolean" },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>SelectTrade</Title>
          <Description>Exemplo de uso com useState</Description>
          <SelectTradeState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ISelectTrade>;

const Template: ComponentStory<typeof SelectTrade> = (args) => (
  <SelectTrade {...args} />
);

export const Default = Template.bind({});
