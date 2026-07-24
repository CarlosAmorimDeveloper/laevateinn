import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { TextDayVariation } from "../../TextDayVariation/TextDayVariation";
import { ActiveFilteredItem, IActiveFilteredItem } from "../ActiveFilteredItem";

export default {
  title: "Layout/PicPay/ActiveFilteredItem",
  component: ActiveFilteredItem,
  args: {
    bordered: true,
    loading: false,
    icon: "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    title: `Bolsa Gringa`,
    region: "br",
    tag: "JBSS3",
    ContentSubscription: () => (
      <TextDayVariation percentage="-0,05" value="R$ 1,00" loading={false} />
    ),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ActiveFilteredItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveFilteredItem>;

const Template: ComponentStory<typeof ActiveFilteredItem> = (args) => (
  <ActiveFilteredItem {...args} />
);

export const Default = Template.bind({});
