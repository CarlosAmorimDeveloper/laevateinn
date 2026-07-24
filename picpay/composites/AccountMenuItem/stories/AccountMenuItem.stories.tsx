import { CurrencyUnion } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { AccountMenuItem, IAccountMenuItem } from "../AccountMenuItem";

export default {
  title: "Layout/PicPay/AccountMenuItem",
  component: AccountMenuItem,
  args: {
    title: "Notas de corretagem",
    description: "Ações, ETFs, FIIs e BDRs",
    iconLeft: <CurrencyUnion.Web height={20} width={20} fill="#238662" />,
    href: "#",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    iconLeft: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AccountMenuItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IAccountMenuItem>;

const Template: ComponentStory<typeof AccountMenuItem> = (args) => (
  <AccountMenuItem {...args} />
);

export const Default = Template.bind({});

export const WithoutIcon = Template.bind({});
WithoutIcon.args = {
  title: "Assinatura eletrônica",
  href: "",
  iconLeft: null,
  description: "",
};
