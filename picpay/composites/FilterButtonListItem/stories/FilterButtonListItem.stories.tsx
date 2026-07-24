import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import {
  FilterButtonListItem,
  IFilterButtonListItem,
} from "../FilterButtonListItem";
import { FilterButtonListState } from "../state";

export default {
  title: "Layout/PicPay/FilterButtonListItem",
  component: FilterButtonListItem,
  args: {
    loading: false,
    region: "br",
    type: "default",
    title: "Ações",
    selected: false,
  },
  argTypes: {
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
    type: {
      control: { type: "radio" },
      options: ["default", "thematic"],
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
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
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFilterButtonListItem>;

const Template: ComponentStory<typeof FilterButtonListItem> = (args) => (
  <FilterButtonListItem {...args} />
);

export const Default = Template.bind({});
