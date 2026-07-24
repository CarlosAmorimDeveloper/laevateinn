import { TradingBookState } from "../state";
import { ITradingBook, TradingBook } from "../TradingBook";

import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";

export default {
  title: "Layout/PicPay/TradingBook",
  component: TradingBook,
  args: {
    loading: false,
    bookForce: { sellPercentage: 0.5, buyPercentage: 0.5 },
    leftLabel: "Venda",
    rightLabel: "Compra",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TradingBook</Title>
          <Description>Exemplo de uso com useState</Description>
          <TradingBookState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITradingBook>;

const Template: ComponentStory<typeof TradingBook> = (args) => (
  <TradingBook {...args} />
);

export const Default = Template.bind({});
