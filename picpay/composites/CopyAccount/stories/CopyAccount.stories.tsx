import { Copy } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { CopyAccount, ICopyAccount } from "../CopyAccount";

export default {
  title: "Layout/PicPay/CopyAccount",
  component: CopyAccount,
  args: {
    loading: false,
    title: "732",
    description: "Banco",
    iconName: <Copy.Web height={24} width={24} />,
    onCopyClick: () => alert("Clicou"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>CopyAccount</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ICopyAccount>;

const Template: ComponentStory<typeof CopyAccount> = (args) => (
  <CopyAccount {...args} />
);

export const Default = Template.bind({});
