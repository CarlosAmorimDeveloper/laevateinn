import { IItemMenu, ItemMenu } from "..";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/Institucional/ItemMenu",
  component: ItemMenu,
  args: {
    loading: false,
    selected: false,
    onClick: () => {},
    title: "Brazuca",
    region: "br",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ItemMenu</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IItemMenu>;

const Template: ComponentStory<typeof ItemMenu> = (args) => (
  <ItemMenu {...args} />
);

export const Default = Template.bind({});
