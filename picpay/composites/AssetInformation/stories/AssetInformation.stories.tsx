import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { AssetInformation, IAssetInformation } from "../AssetInformation";

export default {
  title: "Layout/PicPay/AssetInformation",
  component: AssetInformation,
  args: {
    loading: false,
    hasGain: false,
    hasTopBorder: false,
    hasBottomBorder: false,
    label: "Mínima",
    value: "R$ 36,04",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AssetInformation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IAssetInformation>;

const Template: ComponentStory<typeof AssetInformation> = (args) => (
  <AssetInformation {...args} />
);

export const Default = Template.bind({});
