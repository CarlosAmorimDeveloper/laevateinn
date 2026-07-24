import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import {
  FilterButtonListItem,
  IFilterButtonListItem,
} from "../FilterButtonListItem";
import { FilterButtonListState } from "../state";

export default {
  title: "Layout/Dash/FilterButtonListItem",
  component: FilterButtonListItem,
  args: {
    selected: false,
    title: "Botão 1",
    onClick: () => {},
    pointerColor: "#00CC00",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>FilterButtonListItem</Title>
          <Description>Exemplo de uso com useState</Description>
          <FilterButtonListState />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IFilterButtonListItem>;

const Template: ComponentStory<typeof FilterButtonListItem> = (args) => (
  <FilterButtonListItem {...args} />
);

export const Default = Template.bind({});
