import React from "react";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { FixedIncomeCard, IFixedIncomeCard } from "../";

export default {
  title: "Layout/Picpay/FixedIncomeCard",
  component: FixedIncomeCard,
  args: {
    loading: false,
    error: "",
    tag: "Prefixado jun/2032",
    title: "LCA Banco Original",
    subTitle: "Juros semestrais",
    description: "103,50% do CDI",
    valueLabel: "Valor mínimo",
    value: "R$ 4.830,50",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    onClick: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>FixedIncomeCard</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFixedIncomeCard>;

const Template: ComponentStory<typeof FixedIncomeCard> = (args) => (
  <FixedIncomeCard {...args} />
);

export const Default = Template.bind({});
