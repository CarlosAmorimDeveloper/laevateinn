import { IMyOrdersListItem, MyOrdersListItem } from "..";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/HomeBroker/MyOrdersListItem",
  component: MyOrdersListItem,
  args: {
    loading: false,
    statusColor: "execute",
    tag: "NIKE24",
    tagName: "Nike",
    title: "Executada",
    orderTypeLabel: "Tipo de pedido",
    orderType: "Compra",
    quantityLabel: "Quantidade",
    quantity: "200",
    orderUpdateLabel: "Atualização",
    date: "11/04/2022 às 16:32",
    labelInformation: "Ver mais informações",
    onClickInformation: () => alert("Clique"),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
    statusColor: {
      control: { type: "radio" },
      options: ["execute", "canceled", "opened", "partial-executed"],
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>MyOrdersListItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IMyOrdersListItem>;

const Template: ComponentStory<typeof MyOrdersListItem> = (args) => (
  <MyOrdersListItem {...args} />
);

export const Default = Template.bind({});
