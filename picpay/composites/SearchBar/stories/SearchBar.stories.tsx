import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ISearchBar, SearchBar } from "../SearchBar";
import { SearchBarState } from "../state";

export default {
  title: "Layout/PicPay/SearchBar",
  component: SearchBar,
  args: {
    loading: false,
    placeholder: "Pesquisar",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>SearchBar</Title>
          <Description>Exemplo de uso com useState</Description>
          <SearchBarState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ISearchBar>;

const Template: ComponentStory<typeof SearchBar> = (args) => (
  <SearchBar {...args} />
);

export const Default = Template.bind({});
