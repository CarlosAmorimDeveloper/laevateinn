import { ComeInvestUsd } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { Text } from "../../../../src/components/primitives/Text";
import { BannerInvestment, IBannerInvestment } from "../BannerInvestment";

export default {
  title: "Layout/PicPay/BannerInvestment",
  component: BannerInvestment,
  args: {
    title: "Vem investir na Bolsa Gringa!",
    description: (
      <Text style={{ color: "#fff" }}>
        Compre ações de marcas internacionais.
        <b> Abra sua conta e aproveite!</b>
      </Text>
    ),
    onClick: () => alert("Click"),
    us: true,
    icon: ComeInvestUsd,
    loading: false,
  },
  argTypes: {
    description: {
      control: { type: null },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>BannerInvestment</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<IBannerInvestment>,
};

const Template: ComponentStory<typeof BannerInvestment> = (args) => (
  <BannerInvestment {...args} />
);

export const Default = Template.bind({});
