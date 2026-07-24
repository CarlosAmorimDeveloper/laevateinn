import { ArrowRight, FeedbackInfo } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IInformCard, InformCard } from "../InformCard";

export default {
  title: "Layout/PicPay/InformCard",
  component: InformCard,
  args: {
    loading: false,
    title: "Atividades",
    iconInfo: <FeedbackInfo.Web fill="#486DE8" width={20} height={20} />,
    activeDescription: "Ativos brazucas",
    activePress: () => {},
    activeValue: "12",
    orderDescription: "Ordens em aberto",
    orderPress: () => {},
    orderValue: "3",
    saleOffDescription: "Lançamentos futuros",
    saleOffPress: () => {},
    saleOffValue: "R$ 0,00",
    iconArrow: <ArrowRight.Web fill="#333333" width={24} height={24} />,
    error: "",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>InformCard</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IInformCard>;

const Template: ComponentStory<typeof InformCard> = (args) => (
  <InformCard {...args} />
);

export const Default = Template.bind({});
