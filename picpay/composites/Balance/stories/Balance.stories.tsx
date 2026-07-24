import { Wallet } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { Box } from "../../../../src/components/primitives/Box";
import { TextBalance } from "../../TextBalance/TextBalance";
import { TextProfitability } from "../../TextProfitability/TextProfitability";
import { Balance, IBalance } from "../Balance";

export default {
  title: "Layout/PicPay/Balance",
  component: Balance,
  args: {
    title: "Meu patrimônio",
    type: "profitability",
    icon: <Wallet.Web height={20} width={20} fill="#238662" />,
    loading: false,
    sensitiveInfo: false,
    toogleSensitive: () => alert("sensitive"),
    onClickInfo: () => alert("info"),
    ContentSubscription: () => (
      <Box style={{ display: "flex" }}>
        <TextBalance title={"Patrimônio total"} value={"22.332,79"} />
        <TextProfitability
          currency={"R$"}
          title={"Patrimônio total"}
          value={"22.332,79"}
        />
      </Box>
    ),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    dataTestId: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Balance</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IBalance>;

const Template: ComponentStory<typeof Balance> = (args) => (
  <Balance {...args} />
);

export const Default = Template.bind({});
