import { ArrowRight } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IMyOrderListItem, MyOrderListItem } from "../MyOrderListItem";

export default {
  title: "Layout/PicPay/MyOrderListItem",
  component: MyOrderListItem,
  args: {
    loading: false,
    type: "execute",
    tickerImage:
      "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    company: "Petrobras",
    ticker: "PETR4",
    labelTag: "Executado",
    iconArrow: <ArrowRight.Web height={24} width={24} fill="#333333" />,
    orderTypeLabel: "Tipo de pedido",
    orderTypeValue: "Compra",
    quantityLabel: "Quantidade",
    quantityValue: "200",
    updateLabel: "Atualização",
    updateValue: "14/04/2022",
    href: "",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    type: {
      control: { type: "radio" },
      options: ["execute", "canceled", "opened", "partial-executed"],
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>MyOrderListItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IMyOrderListItem>;

const Template: ComponentStory<typeof MyOrderListItem> = (args) => (
  <MyOrderListItem {...args} />
);

export const Default = Template.bind({});
