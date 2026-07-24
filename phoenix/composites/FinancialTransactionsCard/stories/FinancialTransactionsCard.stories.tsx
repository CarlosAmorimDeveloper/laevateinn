import { FinancialTransactionsCard, IFinancialTransactionsCard } from "..";
import { FloatingActionButton } from "../../../Icons";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/HomeBroker/FinancialTransactionsCard",
  component: FinancialTransactionsCard,
  args: {
    loading: false,
    href: "",
    number: "15",
    title: "Ativo BR",
    iconButton: FloatingActionButton,
    onClickButton: () => alert("Click botão"),
    error: "",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>FinancialTransactionsCard</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IFinancialTransactionsCard>;

const Template: ComponentStory<typeof FinancialTransactionsCard> = (args) => (
  <FinancialTransactionsCard {...args} />
);

export const Default = Template.bind({});
