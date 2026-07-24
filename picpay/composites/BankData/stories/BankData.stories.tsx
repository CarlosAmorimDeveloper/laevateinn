import { Copy } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { BankData, IBankData } from "../BankData";

export default {
  title: "Layout/PicPay/BankData",
  component: BankData,
  args: {
    loading: false,
    bankTitle: "469 - Liga Invest",
    bankDescription: "Banco",
    agencyTitle: "00001",
    agencyDescription: "Agência",
    accountTitle: "000000203-3",
    accountDescription: "Número da conta",
    bankIcon: <Copy.Web fill="#333333" width={18} height={20} />,
    agencyIcon: <Copy.Web fill="#333333" width={18} height={20} />,
    accountIcon: <Copy.Web fill="#333333" width={18} height={20} />,
    onBankClick: () => alert("Bank"),
    onAgencyClick: () => alert("Agency"),
    onAccountClick: () => alert("Account"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BankData</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IBankData>;

const Template: ComponentStory<typeof BankData> = (args) => (
  <BankData {...args} />
);

export const Default = Template.bind({});
