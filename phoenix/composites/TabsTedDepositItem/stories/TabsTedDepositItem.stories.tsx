import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ITabsTedDepositItem, TabsTedDepositItem } from "..";

export default {
  title: "Layout/HomeBroker/TabsTedDepositItem",
  component: TabsTedDepositItem,
  args: {
    loading: false,
    error: "",
    labelBank: "Banco",
    bank: "368 - Liga invest",
    labelClientNumber: "Número de cliente",
    clientNumber: "25316879",
    labelAgency: "Agência",
    agency: "00001",
    labelAccount: "Conta corrente",
    account: "1234567-8",
    bankClick: () => alert("Click Banco"),
    clientNumberClick: () => alert("Click Cliente"),
    agencyClick: () => alert("Click Agência"),
    accountClick: () => alert("Click Conta"),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TabsTedDepositItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITabsTedDepositItem>;

const Template: ComponentStory<typeof TabsTedDepositItem> = (args) => (
  <TabsTedDepositItem {...args} />
);

export const Default = Template.bind({});
