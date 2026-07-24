import { FlagSquareBr } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ExploreItem, IExploreItem } from "../ExploreItem";

export default {
  title: "Layout/PicPay/ExploreItem",
  component: ExploreItem,
  args: {
    icon: <FlagSquareBr.Web height={24} width={24} />,
    title: `Bolsa Gringa`,
    loading: false,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ExploreItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IExploreItem>;

const Template: ComponentStory<typeof ExploreItem> = (args) => (
  <ExploreItem {...args} />
);

export const Default = Template.bind({});
