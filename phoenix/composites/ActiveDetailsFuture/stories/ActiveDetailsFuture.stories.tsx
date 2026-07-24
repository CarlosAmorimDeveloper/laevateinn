import { Wallet } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ActiveDetailsFuture, IActiveDetailsFuture } from "..";

export default {
  title: "Layout/HomeBroker/ActiveDetailsFuture",
  component: ActiveDetailsFuture,
  args: {
    loading: false,
    ticker: "jbss3",
    description: "está na sua carteira",
    ammount: "200.000",
    ammountLabel: "Quantidade",
    profitability: "+4,12",
    profitabilityLabel: "Rentabilidade",
    icon: <Wallet.Web height={16} width={16} fill="#000" />,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    icon: { control: { type: null } },
    loading: {
      control: { type: "boolean" },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActiveDetailsFuture</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveDetailsFuture>;

const Template: ComponentStory<typeof ActiveDetailsFuture> = (args) => (
  <ActiveDetailsFuture {...args} />
);

export const Default = Template.bind({});
