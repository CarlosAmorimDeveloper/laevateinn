import React from "react";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { FixedIncomeItemFavorite, IFixedIncomeItemFavorite } from "../";

export default {
  title: "Layout/Picpay/FixedIncomeItemFavorite",
  component: FixedIncomeItemFavorite,
  args: {
    loading: false,
    isFavorite: false,
    error: "",
    onClick: () => alert("Click on component"),
    onEditClick: () => alert("Click on edit"),
    onHeartClick: () => alert("Click on heart"),
    title: "LCI Banco Original",
    description: "",
    tagData: ["Prefixado jun/2032", "FGC", "Fitch - AAA"],
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    onClick: { control: { type: null } },
    onEditClick: { control: { type: null } },
    onHeartClick: { control: { type: null } },
    tagData: { control: { type: null } },
    dataTestId: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>FeedbackComponent</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IFixedIncomeItemFavorite>;

const Template: ComponentStory<typeof FixedIncomeItemFavorite> = (args) => (
  <FixedIncomeItemFavorite {...args} />
);

export const Default = Template.bind({});
