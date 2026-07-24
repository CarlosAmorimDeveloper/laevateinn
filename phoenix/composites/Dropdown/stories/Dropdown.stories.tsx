import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Dropdown, IDropdown } from "..";
import { StatusData } from "../mock";
import { DropdownState } from "../state";

export default {
  title: "Layout/HomeBroker/Dropdown",
  component: Dropdown,
  args: {
    disabled: false,
    options: StatusData,
    placeholder: "Selecione",
    label: "Status",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Dropdown</Title>
          <Description>Exemplo de uso com useState</Description>
          <DropdownState />
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IDropdown>;

const Template: ComponentStory<typeof Dropdown> = (args) => (
  <Dropdown {...args} />
);

export const Default = Template.bind({});
