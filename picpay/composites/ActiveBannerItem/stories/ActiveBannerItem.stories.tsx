import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { TextDayVariation } from "../../TextDayVariation/TextDayVariation";
import { ActiveBannerItem, IActiveBannerItem } from "../ActiveBannerItem";
export default {
  title: "Layout/PicPay/ActiveBannerItem",
  component: ActiveBannerItem,
  args: {
    loading: false,
    icon: "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    title: "Bolsa Gringa",
    region: "br",
    tag: "JBSS3",
    ContentSubscription: () => (
      <TextDayVariation percentage="-0,05" value="R$ 1,00" loading={false} />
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
          <Title>ActiveBannerItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IActiveBannerItem>;

const Template: ComponentStory<typeof ActiveBannerItem> = (args) => (
  <ActiveBannerItem {...args} />
);

export const Default = Template.bind({});
