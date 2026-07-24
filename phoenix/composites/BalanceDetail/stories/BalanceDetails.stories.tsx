import { CurrencyBr, Info } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { BalanceDetail, IBalanceDetail } from "..";

export default {
  title: "Layout/HomeBroker/BalanceDetail",
  component: BalanceDetail,
  args: {
    loading: false,
    title: "Quarta | 17 agosto",
    titleFontSize: 14,
    icon: <Info.Web width={32} height={32} fill="#65747A" />,
    value: "+ 124,37",
    valueFontSize: 20,
    currency: <CurrencyBr.Web width={32} height={32} />,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ContactCard</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IBalanceDetail>;

const Template: ComponentStory<typeof BalanceDetail> = (args) => (
  <BalanceDetail {...args} />
);

export const Default = Template.bind({});
