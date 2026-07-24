import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { BannerRate, IBannerRate } from "../BannerRate";
import { BannerRateData } from "../data";

import { ComponentStory, Meta } from "@storybook/react";
import { Tariff, TariffBlack } from "../../../Icons";

export default {
  title: "Layout/Institucional/BannerRate",
  component: BannerRate,
  args: {
    loading: false,
    tariffCardData: BannerRateData,
    tariffIconMobile: Tariff,
    tariffIconWeb: TariffBlack,
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    tariffCardData: { control: { type: null } },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BannerRate</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<IBannerRate>,
};

const Template: ComponentStory<typeof BannerRate> = (args) => (
  <BannerRate {...args} />
);

export const Default = Template.bind({});
