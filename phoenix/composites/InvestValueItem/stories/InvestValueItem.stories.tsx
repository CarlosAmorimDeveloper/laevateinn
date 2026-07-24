import { ArrowRightMonotalic } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IInvestValueItem, InvestValueItem } from "../";

export default {
  title: "Layout/HomeBroker/InvestValueItem",
  component: InvestValueItem,
  args: {
    loading: false,
    label: "R$",
    price: "5",
    iconName: <ArrowRightMonotalic.Web width={24} height={16} />,
    href: "",
    onClick: () => alert("Click"),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InvestValueItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IInvestValueItem>;

const Template: ComponentStory<typeof InvestValueItem> = (args) => (
  <InvestValueItem {...args} />
);

export const Default = Template.bind({});
