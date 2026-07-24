import React from "react";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ButtonFilter, IButtonFilter } from "..";

export default {
  title: "Layout/HomeBroker/ButtonFilter",
  component: ButtonFilter,
  args: {
    loading: false,
    isSelected: false,
    children: "Bolsa Brazuca",
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ButtonFilter</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<IButtonFilter>,
};

const Template: ComponentStory<typeof ButtonFilter> = (args) => (
  <ButtonFilter {...args} />
);

export const Default = Template.bind({});
