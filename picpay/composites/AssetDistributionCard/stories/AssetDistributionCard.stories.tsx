import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import {
  AssetDistributionCard,
  IAssetDistributionCard,
} from "../AssetDistributionCard";

export default {
  title: "Layout/PicPay/AssetDistributionCard",
  component: AssetDistributionCard,
  args: {
    loading: false,
    sensitiveInfo: false,
    title: "Ações",
    value: "35",
    progress: 35,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    loadingProps: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AssetDistributionCard</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IAssetDistributionCard>;

const Template: ComponentStory<typeof AssetDistributionCard> = (args) => (
  <AssetDistributionCard {...args} />
);

export const Default = Template.bind({});
