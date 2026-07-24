import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import {
  ITextPercentVariation,
  TextPercentVariation,
} from "../TextPercentVariation";

export default {
  title: "Layout/PicPay/TextPercentVariation",
  component: TextPercentVariation,
  args: {
    loading: false,
    hasLeftIcon: true,
    hasRightIcon: false,
    percentageDayVariation: "+0,41%",
    iconType: "arrow",
    region: "br",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    iconType: {
      control: { type: "radio" },
      options: ["arrow", "pointer"],
    },
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>TextPercentVariation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ITextPercentVariation>;

const Template: ComponentStory<typeof TextPercentVariation> = (args) => (
  <TextPercentVariation {...args} />
);

export const Default = Template.bind({});
