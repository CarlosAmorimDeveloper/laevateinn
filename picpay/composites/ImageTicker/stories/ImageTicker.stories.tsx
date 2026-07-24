import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IImageTicker, ImageTicker } from "../ImageTicker";

export default {
  title: "Layout/PicPay/ImageTicker",
  component: ImageTicker,
  args: {
    src: "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
    tickerFallback: "j",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ImageTicker</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IImageTicker>;

const Template: ComponentStory<typeof ImageTicker> = (args) => (
  <ImageTicker {...args} />
);

export const Default = Template.bind({});
