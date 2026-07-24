import { UsdCircle } from "@laevateinn/temple/picpay";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import React from "react";
import { IOverviewMenu, OverviewMenu } from "../OverviewMenu";

export default {
  title: "Layout/PicPay/OverviewMenu",
  component: OverviewMenu,
  args: {
    title: "Total carteira Brazuca ",
    percentage: 80,
    amount: "R$ 15.084,74",
    investedAmountLabel: "Valor investido",
    investedAmount: "R$ 10.000,74",
    balanceLabel: "Saldo em conta",
    balance: "R$ 5.084,00",
    onClickSensitiveInfo: () => {},
    sensitiveInfo: false,
    providerLabel: "Plataforma",
    region: "br",
    loading: false,
    balanceAvailableIcon: <UsdCircle.Web fill="#FFF" width={16} height={16} />,
    nextReleasesIcon: <UsdCircle.Web fill="#FFF" width={16} height={16} />,
    balanceAvailableLabel: "Saldo disponível:",
    balanceAvailable: "R$ 2.965,00",
    balanceAvailableDate: "Hoje",
    nextReleasesLabel: "Próximos lançamentos:",
    nextReleases: "R$ 85,00",
    nextReleasesDate: "Hoje",
    textColor: "white",
  },
  argTypes: {
    region: {
      control: { type: "radio" },
      options: ["br", "us"],
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Componente</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IOverviewMenu>;

const Template: ComponentStory<typeof OverviewMenu> = (args) => (
  <OverviewMenu {...args} />
);

export const Default = Template.bind({});
