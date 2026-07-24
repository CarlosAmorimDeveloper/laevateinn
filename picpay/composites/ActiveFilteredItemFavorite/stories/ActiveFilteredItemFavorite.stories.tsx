import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import {
  ActiveFilteredItemFavorite,
  IActiveFilteredItemFavorite,
} from "../ActiveFilteredItemFavorite";

export default {
  title: "Layout/PicPay/ActiveFilteredItemFavorite",
  component: ActiveFilteredItemFavorite,
  args: {
    isFavorite: false,
    isEditing: false,
    bordered: true,
    loadingSubscription: false,
    loading: false,
    icon: "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    title: `Bolsa Gringa`,
    region: "br",
    value: "$ 142,70",
    percentual: "-3,26%",
    tag: "JBSS3",
    onHeartClick: () => {},
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    loading: {
      control: { type: "boolean" },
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
          <Title>ActiveFilteredItemFavorite</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveFilteredItemFavorite>;

const Template: ComponentStory<typeof ActiveFilteredItemFavorite> = (args) => (
  <ActiveFilteredItemFavorite {...args} />
);

export const Default = Template.bind({});
