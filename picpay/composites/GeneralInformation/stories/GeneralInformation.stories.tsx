import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { GeneralInformation, IGeneralInformation } from "../GeneralInformation";

export default {
  title: "Layout/PicPay/GeneralInformation",
  component: GeneralInformation,
  args: {
    isFavorite: false,
    loading: false,
    loadingSubscription: false,
    src: "https://logodownload.org/wp-content/uploads/2019/10/alpargatas-logo.png",
    imageFallback: "Alpargatas",
    tickerName: "Alpargatas",
    ticker: "ALPA4",
    price: "R$ 62,35",
    percentVariation: "+0,41%",
    region: "br",
    onHeartClick: () => {},
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    tickerFallback: { table: { disable: true } },
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>GeneralInformation</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IGeneralInformation>;

const Template: ComponentStory<typeof GeneralInformation> = (args) => (
  <GeneralInformation {...args} />
);

export const Default = Template.bind({});
