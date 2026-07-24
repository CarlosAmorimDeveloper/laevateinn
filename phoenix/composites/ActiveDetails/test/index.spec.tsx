import { Wallet } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ActiveDetails } from "../ActiveDetails";

describe("ActiveDetails", () => {
  test("Should be rendered without data", () => {
    render(<ActiveDetails dataTestId="active-details" />);
    expect(screen.getAllByTestId("active-details")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<ActiveDetails loading dataTestId="active-details-loading" />);
    expect(screen.getAllByTestId("active-details-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(<ActiveDetails error dataTestId="active-details-error" />);
    expect(screen.getAllByTestId("active-details-error")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ActiveDetails
        ammount="2.000"
        ammountLabel="Qtde"
        description="está na sua carteira"
        error={false}
        icon={<Wallet.Web height={16} width={16} />}
        loading={false}
        priceAverage="R$ 35,98"
        priceAverageDescription="Preço médio"
        profitability="4,12"
        profitabilityLabel="Rentabilidade"
        ticker="jbss3"
        totalValue="R$ 71.600,13"
        totalValueDescription="Total investido"
      />
    ).root;
    expect(tree.props).toMatchObject({
      ammount: "2.000",
      ammountLabel: "Qtde",
      description: "está na sua carteira",
      error: false,
      icon: <Wallet.Web height={16} width={16} />,
      loading: false,
      priceAverage: "R$ 35,98",
      priceAverageDescription: "Preço médio",
      profitability: "4,12",
      profitabilityLabel: "Rentabilidade",
      ticker: "jbss3",
      totalValue: "R$ 71.600,13",
      totalValueDescription: "Total investido",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveDetails
          ammount="2.000"
          ammountLabel="Qtde"
          description="está na sua carteira"
          error={false}
          icon={<Wallet.Web height={16} width={16} />}
          loading={false}
          priceAverage="R$ 35,98"
          priceAverageDescription="Preço médio"
          profitability="4,12"
          profitabilityLabel="Rentabilidade"
          ticker="jbss3"
          totalValue="R$ 71.600,13"
          totalValueDescription="Total investido"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
