import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ITextDayVariation, TextDayVariation } from "../TextDayVariation";

export default {
  title: "Layout/PicPay/TextDayVariation",
  component: TextDayVariation,
  args: {
    loading: false,
    sensitiveInfo: false,
    percentage: "-0,05",
    value: "R$ 1,00",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextDayVariation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITextDayVariation>;

const Template: ComponentStory<typeof TextDayVariation> = (args) => (
  <TextDayVariation {...args} />
);

export const Default = Template.bind({});
