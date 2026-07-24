import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IMovementsItem, MovementsItem } from "..";

export default {
  title: "Layout/HomeBroker/MovementsItem",
  component: MovementsItem,
  args: {
    loading: false,
    error: "",
    date: "10/09/2022",
    hour: "13:15",
    type: "Compra",
    orderType: "A mercado",
    ticker: "JBSS3",
    ammount: "100",
    value: "R$ 26,42",
    totalValue: "R$ 100.000,00",
    orderStatus: "in-progress",
    orderStatusName: "Em andamento",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>MovementsItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IMovementsItem>;

const Template: ComponentStory<typeof MovementsItem> = (args) => (
  <MovementsItem {...args} />
);

export const Default = Template.bind({});
