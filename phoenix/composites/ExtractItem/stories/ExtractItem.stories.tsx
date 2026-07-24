import { CurrencyDollar } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ExtractItem, IExtractItem } from "..";

export default {
  title: "Layout/HomeBroker/ExtractItem",
  component: ExtractItem,
  args: {
    loading: false,
    title: "Grana recebida | TED",
    description: "Natasha Romanova",
    activityLabel: "Banco Original",
    date: "11 Mar",
    value: "R$ 12.000,00",
    iconLeft: <CurrencyDollar.Web width={26} height={26} fill="#00CC00" />,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ExtractItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IExtractItem>;

const Template: ComponentStory<typeof ExtractItem> = (args) => (
  <ExtractItem {...args} />
);

export const Default = Template.bind({});
