import { Wallet } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ActiveDetailsFuture } from "../ActiveDetailsFuture";

describe("ActiveDetailsFuture", () => {
  test("Should be rendered without data", () => {
    render(<ActiveDetailsFuture dataTestId="active-details-future" />);
    expect(screen.getAllByTestId("active-details-future")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ActiveDetailsFuture loading dataTestId="active-details-future-loading" />
    );
    expect(screen.getAllByTestId("active-details-future-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ActiveDetailsFuture
        ammount="2.000"
        ammountLabel="Qtde"
        description="está na sua carteira"
        icon={<Wallet.Web height={16} width={16} />}
        loading={false}
        profitability="4,12"
        profitabilityLabel="Rentabilidade"
        ticker="jbss3"
      />
    ).root;
    expect(tree.props).toMatchObject({
      ammount: "2.000",
      ammountLabel: "Qtde",
      description: "está na sua carteira",
      icon: <Wallet.Web height={16} width={16} />,
      loading: false,
      profitability: "4,12",
      profitabilityLabel: "Rentabilidade",
      ticker: "jbss3",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveDetailsFuture
          ammount="2.000"
          ammountLabel="Qtde"
          description="está na sua carteira"
          icon={<Wallet.Web height={16} width={16} />}
          loading={false}
          profitability="4,12"
          profitabilityLabel="Rentabilidade"
          ticker="jbss3"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
