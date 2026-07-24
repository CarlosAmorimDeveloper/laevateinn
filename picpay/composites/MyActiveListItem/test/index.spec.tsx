import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { MyActiveListItem } from "../MyActiveListItem";

describe("MyActiveListItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <MyActiveListItem
          ammount="100"
          ammountLabel="Ações"
          averagePrice="R$ 26,00"
          averagePriceLabel="Preço médio"
          company="Gol Linhas Aéreas"
          image=""
          investmentValue="R$2.600,02"
          investmentValueLabel="Valor investido"
          onClickExpandable={() => {}}
          percentual="8,9"
          priceVariation="R$ 0,20"
          profitabilityLabel="Rentabilidade"
          ticker="GOLL3"
          tickerLabel="Preço atual"
          tickerValue="R$ 26,02"
          sensitiveInfo
          href="://"
          region="br"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        href="://"
        percentual="8,9"
        priceVariation="R$ 0,20"
        region="br"
        ticker="GOLL3"
        tickerValue="R$ 26,02"
        dataTestId="my-activelist-item-loading"
        loading
      />
    );
    expect(screen.getAllByTestId("my-activelist-item-loading")).toBeTruthy();
  });

  test("Should render loading subscription statement", () => {
    render(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        href="://"
        percentual="8,9"
        priceVariation="R$ 0,20"
        region="br"
        ticker="GOLL3"
        tickerValue="R$ 26,02"
        activeProfitabilityLabel="30,00"
        loadingSubscription={true}
      />
    );
    expect(
      screen.getByTestId("my-activelist-item-loading-subscription")
    ).toBeTruthy();
  });

  test("Should have sensitiveInfo", () => {
    render(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        href="://"
        percentual="8,9"
        priceVariation="R$ 0,20"
        region="br"
        ticker="GOLL3"
        tickerValue="R$ 26,02"
        dataTestId="my-activelist-item-sensitive-info"
        sensitiveInfo
      />
    );
    expect(
      screen.getAllByTestId("my-activelist-item-sensitive-info")
    ).toBeTruthy();
  });
});
