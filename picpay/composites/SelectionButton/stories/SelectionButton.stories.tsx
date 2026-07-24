import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ISelectionButton, SelectionButton } from "../SelectionButton";
import { SelectionButtonState } from "../state";

export default {
  title: "Layout/PicPay/SelectionButton",
  component: SelectionButton,
  args: {
    title: "Pessoa solteira",
  },
  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>SelectionButton</Title>
          <Description>Exemplo de uso com useState</Description>
          <SelectionButtonState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ISelectionButton>;

const Template: ComponentStory<typeof SelectionButton> = (args) => (
  <SelectionButton {...args} />
);

export const Default = Template.bind({});
