import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ButtonDropdown, IButtonDropdown } from "../ButtonDropdown";
import { cidadania } from "../data";

export default {
  title: "Layout/PicPay/ButtonDropdown",
  component: ButtonDropdown,
  args: {
    title: "Cidadania",
    placeholder: "Selecione",
    options: cidadania,
  },
  argTypes: {
    error: {
      control: {
        type: "select",
        options: {
          error: "Opa! Escolha uma das opções pra continuar",
          notError: "",
        },
      },
    },
    options: {
      table: {
        type: {
          summary: "OptionsOrGroups<unknown, GroupBase<unknown>> | undefined",
        },
      },
    },
    placeholder: { table: { type: { summary: "string" } } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonDropdown</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IButtonDropdown>;

const Template: ComponentStory<typeof ButtonDropdown> = (args) => (
  <ButtonDropdown {...args} />
);

export const Default = Template.bind({});
