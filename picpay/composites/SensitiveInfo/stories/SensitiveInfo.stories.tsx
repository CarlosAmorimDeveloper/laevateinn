import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { ISensitiveInfo, SensitiveInfo } from "../SensitiveInfo";

export default {
  title: "Layout/PicPay/SensitiveInfo",
  component: SensitiveInfo,
  args: {
    maxWidth: 180,
    height: 14,
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>SensitiveInfo</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<ISensitiveInfo>;

const Template: ComponentStory<typeof SensitiveInfo> = (args) => (
  <SensitiveInfo {...args} />
);

export const Default = Template.bind({});
