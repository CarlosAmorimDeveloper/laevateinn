import { CurrencyBr, Info } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { BalanceWithdrawItem, IBalanceWithdrawItem } from "../";

export default {
  title: "Layout/HomeBroker/BalanceWithdrawItem",
  component: BalanceWithdrawItem,
  args: {
    loading: false,
    title: "Total investido",
    titleFontSize: 12,
    icon: <Info.Web width={32} height={32} fill="#65747A" />,
    value: "12.054,80",
    valueFontSize: 28,
    currency: <CurrencyBr.Web width={32} height={32} />,
    isVisible: true,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BalanceWithdrawItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IBalanceWithdrawItem>;

const Template: ComponentStory<typeof BalanceWithdrawItem> = (args) => (
  <BalanceWithdrawItem {...args} />
);

export const Default = Template.bind({});
