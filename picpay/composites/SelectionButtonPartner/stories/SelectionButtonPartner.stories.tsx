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
  ISelectionButtonPartner,
  SelectionButtonPartner,
} from "../SelectionButtonPartner";
import { SelectionButtonPartnerState } from "../state";

export default {
  title: "Layout/PicPay/SelectionButtonPartner",
  component: SelectionButtonPartner,
  args: {
    loading: false,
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
          <Title>SelectionButtonPartner</Title>
          <Description>Exemplo de uso com useState</Description>
          <SelectionButtonPartnerState />
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ISelectionButtonPartner>;

const Template: ComponentStory<typeof SelectionButtonPartner> = (args) => (
  <SelectionButtonPartner {...args} />
);

export const Default = Template.bind({});
