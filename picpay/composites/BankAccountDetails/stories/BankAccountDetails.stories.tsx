import { Edit } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { BankAccountDetails, IBankAccountDetails } from "../BankAccountDetails";

export default {
  title: "Layout/PicPay/BankAccountDetails",
  component: BankAccountDetails,
  args: {
    loading: false,
    error: "",
    tickerImage: "https://pime.ufms.br/files/2019/12/ppay-icon.png",
    title: "PicPay",
    name: "Natasha Romanova",
    agency: "Agência 001",
    account: "Conta 12345-6",
    icon: <Edit.Web height={20} width={20} fill="#333333" />,
    onClickEdit: () => alert("Click Edit"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BankAccountDetails</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IBankAccountDetails>;

const Template: ComponentStory<typeof BankAccountDetails> = (args) => (
  <BankAccountDetails {...args} />
);

export const Default = Template.bind({});
