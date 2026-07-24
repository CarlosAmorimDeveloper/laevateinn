import { IMyActiveListItem, MyActiveListItem } from "..";

import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";

export default {
  title: "Layout/HomeBroker/MyActiveListItem",
  component: MyActiveListItem,
  args: {
    loading: false,
    loadingSubscription: false,
    sensitiveInfo: false,
    company: "Petrobras",
    ticker: "PETR4",
    ammountLabel: "Ações",
    ammount: "1000",
    activePercentual: "-10,9%",
    activePriceVariation: "R$ 13,25",
    tickerLabel: "Preço atual",
    tickerValue: "R$ 26,02",
    activeProfitabilityLabel: "Rentabilidade do ativo",
    averagePrice: "R$ 26,00",
    averagePriceLabel: "Preço médio",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm0uIiPPK2cQdmMVDjR_VAUb2GHxnD7GWQmQyzt4qW77LT5bWUUroyVecQ9RaRvU7x9aE&usqp=CAU",
    investmentValue: "1.843",
    investmentValueLabel: "Valor investido",
    onClickExpandable: () => alert("Click Icon"),
    percentual: "8,9%",
    priceVariation: "+R$ 0,20",
    profitabilityLabel: "Rentabilidade",
    profitabilityDescriptionLabel: "Desde o inicio",
    href: "#",
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>MyActiveListItem</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IMyActiveListItem>;

const Template: ComponentStory<typeof MyActiveListItem> = (args) => (
  <MyActiveListItem {...args} />
);

export const Default = Template.bind({});
