import { FIIs } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IListMarket, ListMarket } from "..";

export default {
  title: "Layout/HomeBroker/ListMarket",
  component: ListMarket,
  args: {
    iconName: FIIs.Outline,
    title: "FIIs",
    description: "Fundos imobiliários",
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
          <Title>ListMarket</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IListMarket>;

const Template: ComponentStory<typeof ListMarket> = (args) => (
  <ListMarket {...args} />
);

export const Default = Template.bind({});
