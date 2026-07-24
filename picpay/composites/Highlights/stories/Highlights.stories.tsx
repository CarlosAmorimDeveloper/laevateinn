import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { TextDayVariation } from "../../TextDayVariation/TextDayVariation";
import { Highlights, IHighlights } from "../Highlights";

export default {
  title: "Layout/PicPay/Highlights",
  component: Highlights,
  args: {
    loading: false,
    icon: "",
    title: `Ambev`,
    region: "br",
    tag: "ABEV3",
    ContentSubscription: () => (
      <TextDayVariation percentage="-0,41" value="R$ 14,76" loading={false} />
    ),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Highlights</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IHighlights>;

const Template: ComponentStory<typeof Highlights> = (args) => (
  <Highlights {...args} />
);

export const Default = Template.bind({});
