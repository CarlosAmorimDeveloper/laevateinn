import { ChevronRight, FlagSquareBr } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ExchangeCard, IExchangeCard } from "../ExchangeCard";

export default {
  title: "Layout/PicPay/ExchangeCard",
  component: ExchangeCard,
  args: {
    loading: false,
    error: "",
    title: "Converter real para dólar",
    titleIcon: <FlagSquareBr.Web height={24} width={24} fill="#136C4C" />,
    rightIcon: <ChevronRight.Web height={16} width={16} fill="#136C4C" />,
    description:
      "Converta seu saldo de real pro dólar pra investir na Bolsa Gringa.",
    onClick: () => alert("Click"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    dataTestId: { control: { type: null } },
    titleIcon: { control: { type: null } },
    rightIcon: { control: { type: null } },
    onClick: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Box</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IExchangeCard>;

const Template: ComponentStory<typeof ExchangeCard> = (args) => (
  <ExchangeCard {...args} />
);

export const Default = Template.bind({});
