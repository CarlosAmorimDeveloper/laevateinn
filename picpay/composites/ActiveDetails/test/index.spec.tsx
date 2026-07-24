import { Wallet } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ActiveDetails } from "../ActiveDetails";

describe("ActiveDetails", () => {
  test("Loading statement should be rendered", () => {
    render(
      <ActiveDetails
        iconWallet={<Wallet.Web height={16} width={16} />}
        ticker="jbss3"
        description="está na sua carteira"
        ammount="2.000"
        ammountLabel="Qtde"
        priceAverage="R$ 35,98"
        priceAverageDescription="Preço médio"
        totalValue="R$ 71.600,13"
        totalValueDescription="Total investido"
        profitability="4,12"
        profitabilityLabel="Rentabilidade"
        error={false}
        loading={true}
        dataTestId="active-details-loading"
      />
    );
    expect(screen.getAllByTestId("active-details-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <ActiveDetails
        iconWallet={<Wallet.Web height={16} width={16} />}
        ticker="jbss3"
        description="está na sua carteira"
        ammount="2.000"
        ammountLabel="Qtde"
        priceAverage="R$ 35,98"
        priceAverageDescription="Preço médio"
        totalValue="R$ 71.600,13"
        totalValueDescription="Total investido"
        profitability="4,12"
        profitabilityLabel="Rentabilidade"
        error={true}
        loading={false}
        dataTestId="active-details-error-statement"
      />
    );
    expect(
      screen.getAllByTestId("active-details-error-statement")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveDetails
          iconWallet={<Wallet.Web height={16} width={16} />}
          ticker="jbss3"
          description="está na sua carteira"
          ammount="2.000"
          ammountLabel="Qtde"
          priceAverage="R$ 35,98"
          priceAverageDescription="Preço médio"
          totalValue="R$ 71.600,13"
          totalValueDescription="Total investido"
          profitability="4,12"
          profitabilityLabel="Rentabilidade"
          error={false}
          loading={false}
          dataTestId="active-details-loading"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
